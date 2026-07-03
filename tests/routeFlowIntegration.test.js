// @MX:NOTE Step099 protects the real stage, validator, world, and progress integration path.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { InteractionController } from "../src/input/InteractionController.js";
import { MoveValidator } from "../src/rules/MoveValidator.js";
import { ProgressStore } from "../src/state/ProgressStore.js";
import { StageController } from "../src/state/StageController.js";
import { RouteGraphWorld } from "../src/world/RouteGraphWorld.js";

function createMemoryStorage() {
	const entries = new Map();

	return {
		getItem: vi.fn((key) => entries.get(key) ?? null),
		setItem: vi.fn((key, value) => entries.set(key, value)),
		removeItem: vi.fn((key) => entries.delete(key)),
	};
}

async function createRouteFlowHarness() {
	const stageController = new StageController();
	await stageController.init(stageManifest, {});

	const world = new RouteGraphWorld();
	await world.loadStage(stageController.getCurrentStage());

	const storage = createMemoryStorage();
	const progressStore = new ProgressStore({
		key: "step099.route-flow",
		storage,
	});
	const renderedSnapshots = [];
	const events = [];

	const feedbackSystem = {
		init: vi.fn(async () => {}),
		showResult: vi.fn(),
		showHint: vi.fn(),
		clear: vi.fn(),
	};
	const layoutManager = {
		init: vi.fn(async () => {}),
		render: vi.fn((snapshot) => renderedSnapshots.push(snapshot)),
		getFeedbackRoot: vi.fn(() => ({ id: "feedback-root" })),
		destroy: vi.fn(),
	};
	const animationController = {
		playCue: vi.fn(async () => {}),
	};
	const accessibilityController = {
		sync: vi.fn(),
		focusActiveTask: vi.fn(),
	};
	const eventBus = {
		emit: vi.fn((type, detail) => events.push({ type, detail })),
	};
	const controller = new InteractionController({
		stageController,
		world,
		validator: new MoveValidator(),
		feedbackSystem,
		layoutManager,
		progressStore,
		animationController,
		accessibilityController,
		eventBus,
	});

	await controller.init({ id: "root" });
	controller.setEnabled(true);

	return {
		controller,
		stageController,
		world,
		progressStore,
		storage,
		renderedSnapshots,
		events,
		feedbackSystem,
		layoutManager,
		animationController,
		accessibilityController,
	};
}

describe("route flow integration", () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-06-18T09:00:00.000Z"));
	});

	it("keeps unsafe moves transient, then persists a safe route and unlocks the next stage", async () => {
		const harness = await createRouteFlowHarness();
		const firstStage = stageManifest.stages[0];

		await harness.controller.handleMove("rename-visible-label");

		expect(harness.world.getSnapshot().completedMoveId).toBeNull();
		expect(
			harness.stageController.getProgressSnapshot().completedStageIds,
		).toEqual([]);
		expect(harness.storage.setItem).not.toHaveBeenCalled();
		expect(harness.feedbackSystem.showResult).toHaveBeenLastCalledWith(
			expect.objectContaining({ valid: false, reasonId: "unsafe-move" }),
		);

		await harness.controller.handleMove(firstStage.expectedMoveId);

		const progress = harness.stageController.getProgressSnapshot();
		expect(progress.completedStageIds).toContain(firstStage.id);
		expect(progress.attemptsByStage[firstStage.id]).toBe(2);
		expect(progress.badgesByStage[firstStage.id]).toEqual(firstStage.badge);
		expect(harness.world.getSnapshot().completedMoveId).toBe(
			firstStage.expectedMoveId,
		);

		const savedProgress = await harness.progressStore.load();
		expect(savedProgress.completedStageIds).toContain(firstStage.id);
		expect(savedProgress.badgesByStage[firstStage.id]).toEqual(
			firstStage.badge,
		);

		await harness.controller.handleContinue();

		expect(harness.stageController.getCurrentStage().id).toBe(
			"wrapper-workshop",
		);
		expect(harness.world.getSnapshot().completedMoveId).toBeNull();
		expect(harness.feedbackSystem.showHint).toHaveBeenLastCalledWith(
			"next",
			"다음 실험 공간이 열렸습니다.",
		);
		expect(harness.animationController.playCue).toHaveBeenCalledWith(
			"success",
			{
				root: { id: "root" },
			},
		);
		expect(harness.events.map((event) => event.type)).toContain(
			"stage:completed",
		);
		expect(harness.renderedSnapshots.at(-1).activeStageId).toBe(
			"wrapper-workshop",
		);
	});

	it("keeps locked stages unavailable and resets only the visual route state on retry", async () => {
		const harness = await createRouteFlowHarness();
		const firstStage = stageManifest.stages[0];

		await harness.controller.handleStageSelect("access-gates");

		expect(harness.stageController.getCurrentStage().id).toBe(firstStage.id);
		expect(harness.events.at(-1)).toEqual({
			type: "stage:selected",
			detail: { stageId: firstStage.id },
		});
		expect(harness.feedbackSystem.clear).toHaveBeenCalled();

		await harness.controller.handleMove(firstStage.expectedMoveId);
		expect(harness.world.getSnapshot().completedMoveId).toBe(
			firstStage.expectedMoveId,
		);

		await harness.controller.handleRetry();

		expect(harness.world.getSnapshot().completedMoveId).toBeNull();
		expect(
			harness.stageController.getProgressSnapshot().completedStageIds,
		).toContain(firstStage.id);
		expect(harness.feedbackSystem.showHint).toHaveBeenLastCalledWith(
			"retry",
			"현재 단계만 다시 시작합니다. 얻은 배지는 그대로 둡니다.",
		);
		expect(harness.accessibilityController.focusActiveTask).toHaveBeenCalled();
	});
});
