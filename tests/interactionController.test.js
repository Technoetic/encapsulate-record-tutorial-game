// @MX:NOTE Step050 verifies learner actions drive validation, persistence, and feedback.
import { beforeEach, describe, expect, it, vi } from "vitest";
import { InteractionController } from "../src/input/InteractionController.js";

function createHarness({ validationResult, saveResult = { ok: true } } = {}) {
	const stage = {
		id: "open-record",
		expectedMoveId: "safe",
		badge: { id: "badge", label: "Badge" },
		moves: [{ id: "safe", valid: true }],
	};
	const worldSnapshot = {
		completedMoveId: null,
		routes: [],
		nodes: [],
	};
	let handlers = null;
	const events = [];
	const defaultResult = validationResult ?? {
		valid: true,
		title: "안전한 움직임입니다",
		message: "좋아요.",
		badgeId: "badge",
		badgeLabel: "Badge",
		animationCueId: "success",
	};
	const stageController = {
		getCurrentStage: vi.fn(() => stage),
		getNextStage: vi.fn(() => ({ ...stage, id: "wrapper-workshop" })),
		selectStage: vi.fn((stageId) => ({ ...stage, id: stageId })),
		recordAttempt: vi.fn(),
		completeStage: vi.fn(() => ({ activeStageId: stage.id })),
		getSnapshot: vi.fn((world) => ({
			title: "Lab",
			activeStageId: stage.id,
			stages: [{ ...stage, status: "active", attempts: 1 }],
			world,
		})),
	};
	const world = {
		getSnapshot: vi.fn(() => worldSnapshot),
		applyMove: vi.fn(() => {
			worldSnapshot.completedMoveId = "safe";
		}),
		loadStage: vi.fn(async () => {}),
		undoLastMove: vi.fn(),
		resetStage: vi.fn(),
	};
	const validator = {
		init: vi.fn(async () => {}),
		validate: vi.fn(() => defaultResult),
	};
	const feedbackSystem = {
		init: vi.fn(async () => {}),
		showResult: vi.fn(),
		showHint: vi.fn(),
		clear: vi.fn(),
	};
	const layoutManager = {
		init: vi.fn(async (_root, nextHandlers) => {
			handlers = nextHandlers;
		}),
		render: vi.fn(),
		getFeedbackRoot: vi.fn(() => ({})),
		destroy: vi.fn(),
	};
	const progressStore = {
		save: vi.fn(async () => saveResult),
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
		validator,
		feedbackSystem,
		layoutManager,
		progressStore,
		animationController,
		accessibilityController,
		eventBus,
	});

	return {
		controller,
		root: {},
		get handlers() {
			return handlers;
		},
		events,
		stageController,
		world,
		validator,
		feedbackSystem,
		layoutManager,
		progressStore,
		animationController,
		accessibilityController,
		eventBus,
	};
}

describe("InteractionController", () => {
	beforeEach(() => {
		vi.spyOn(console, "error").mockImplementation(() => {});
	});

	it("ignores moves until enabled", async () => {
		const harness = createHarness();
		await harness.controller.init(harness.root);

		await harness.controller.handleMove("safe");

		expect(harness.validator.validate).not.toHaveBeenCalled();
	});

	it("validates a safe move, saves progress, renders, and emits completion", async () => {
		const harness = createHarness();
		await harness.controller.init(harness.root);
		harness.controller.setEnabled(true);

		await harness.controller.handleMove("safe");

		expect(harness.stageController.recordAttempt).toHaveBeenCalledWith(
			"open-record",
		);
		expect(harness.world.applyMove).toHaveBeenCalledWith(
			expect.objectContaining({ id: "safe", inputSource: "ui" }),
		);
		expect(harness.progressStore.save).toHaveBeenCalledWith({
			activeStageId: "open-record",
		});
		expect(harness.feedbackSystem.showResult).toHaveBeenCalledWith(
			expect.objectContaining({ valid: true }),
		);
		expect(harness.animationController.playCue).toHaveBeenCalledWith(
			"success",
			{ root: harness.root },
		);
		expect(harness.eventBus.emit).toHaveBeenCalledWith("stage:completed", {
			stageId: "open-record",
			badgeId: "badge",
		});
	});

	it("does not save progress for invalid moves", async () => {
		const harness = createHarness({
			validationResult: {
				valid: false,
				title: "다시 골라보세요",
				message: "안전하지 않아요.",
				animationCueId: "nudge",
			},
		});
		await harness.controller.init(harness.root);
		harness.controller.setEnabled(true);

		await harness.controller.handleMove("unsafe");

		expect(harness.world.applyMove).not.toHaveBeenCalled();
		expect(harness.progressStore.save).not.toHaveBeenCalled();
		expect(harness.feedbackSystem.showResult).toHaveBeenCalledWith(
			expect.objectContaining({ valid: false }),
		);
	});

	it("emits save failure and gates continue on the latest valid result", async () => {
		const harness = createHarness({
			saveResult: { ok: false, reason: "nope" },
		});
		await harness.controller.init(harness.root);
		harness.controller.setEnabled(true);

		await harness.controller.handleMove("safe");
		await harness.controller.handleContinue();

		expect(harness.eventBus.emit).toHaveBeenCalledWith("progress:save-failed", {
			ok: false,
			reason: "nope",
		});
		expect(harness.world.loadStage).toHaveBeenCalledWith(
			expect.objectContaining({ id: "wrapper-workshop" }),
		);
		expect(harness.feedbackSystem.showHint).toHaveBeenCalledWith(
			"next",
			"다음 실험 공간이 열렸습니다.",
		);
	});

	it("wires delegated handlers and catches async handler failures", async () => {
		const harness = createHarness();
		harness.stageController.getCurrentStage.mockImplementationOnce(() => {
			throw new Error("boom");
		});
		await harness.controller.init(harness.root);
		harness.controller.setEnabled(true);

		harness.handlers.onMove("safe");
		await Promise.resolve();
		await Promise.resolve();

		expect(harness.eventBus.emit).toHaveBeenCalledWith("ui:error", {
			message: "boom",
		});
	});
});
