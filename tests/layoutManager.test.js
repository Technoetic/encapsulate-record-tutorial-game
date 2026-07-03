// @MX:NOTE Step050 verifies LayoutManager rendering and delegated UI events.
import { describe, expect, it, vi } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { LayoutManager } from "../src/ui/LayoutManager.js";
import { createInitialWorld } from "../src/world/worldSnapshots.js";

function createRoot() {
	return {
		innerHTML: "",
		listener: null,
		addEventListener(_type, listener) {
			this.listener = listener;
		},
		removeEventListener(_type, listener) {
			if (this.listener === listener) this.listener = null;
		},
		querySelector(selector) {
			return selector === "#feedback-root" ? { id: "feedback-root" } : null;
		},
	};
}

function createSnapshot() {
	const activeStage = {
		...stageManifest.stages[0],
		status: "active",
		attempts: 0,
		earnedBadge: null,
	};
	return {
		title: stageManifest.title,
		activeStageId: activeStage.id,
		stages: [
			activeStage,
			{ ...stageManifest.stages[1], status: "locked", earnedBadge: null },
		],
		world: createInitialWorld(activeStage),
	};
}

function targetFor(selector, dataset) {
	return {
		closest(requested) {
			return requested === selector ? { dataset } : null;
		},
	};
}

describe("LayoutManager", () => {
	it("renders the app shell and exposes the feedback root", async () => {
		const root = createRoot();
		const layout = new LayoutManager();
		await layout.init(root);

		layout.render(createSnapshot());

		expect(root.innerHTML).toContain("app-shell");
		expect(root.innerHTML).toContain("route-board");
		expect(root.innerHTML).toContain("feedback-root");
		expect(layout.getFeedbackRoot()).toEqual({ id: "feedback-root" });
	});

	it("delegates move, stage, and action clicks", async () => {
		const root = createRoot();
		const handlers = {
			onMove: vi.fn(),
			onStageSelect: vi.fn(),
			onUndo: vi.fn(),
			onRetry: vi.fn(),
			onContinue: vi.fn(),
		};
		const layout = new LayoutManager();
		await layout.init(root, handlers);

		root.listener({
			target: targetFor("[data-move-id]", { moveId: "safe-move" }),
		});
		root.listener({
			target: targetFor("[data-stage-id]", { stageId: "wrapper-workshop" }),
		});
		for (const action of ["undo", "retry", "continue"]) {
			root.listener({ target: targetFor("[data-action]", { action }) });
		}

		expect(handlers.onMove).toHaveBeenCalledWith("safe-move");
		expect(handlers.onStageSelect).toHaveBeenCalledWith("wrapper-workshop");
		expect(handlers.onUndo).toHaveBeenCalledTimes(1);
		expect(handlers.onRetry).toHaveBeenCalledTimes(1);
		expect(handlers.onContinue).toHaveBeenCalledTimes(1);
	});

	it("restores focus to the active control after rerendering", async () => {
		const focusedButton = {
			getAttribute(attribute) {
				return attribute === "data-move-id"
					? "block-shared-direct-route"
					: null;
			},
		};
		const restoredButton = {
			getAttribute(attribute) {
				return attribute === "data-move-id"
					? "block-shared-direct-route"
					: null;
			},
			hasAttribute: vi.fn(() => false),
			focus: vi.fn(),
		};
		const root = {
			...createRoot(),
			ownerDocument: { activeElement: focusedButton },
			contains: vi.fn((element) => element === focusedButton),
			querySelectorAll: vi.fn((selector) =>
				selector === "[data-move-id]" ? [restoredButton] : [],
			),
		};
		const layout = new LayoutManager();
		await layout.init(root);

		layout.render(createSnapshot());

		expect(restoredButton.focus).toHaveBeenCalledWith({ preventScroll: true });
	});

	it("removes the click listener on destroy", async () => {
		const root = createRoot();
		const layout = new LayoutManager();
		await layout.init(root);

		layout.destroy();

		expect(root.listener).toBeNull();
	});
});
