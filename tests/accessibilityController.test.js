// @MX:NOTE Step050 verifies live-region sync and keyboard focus handoff.
import { afterEach, describe, expect, it, vi } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { AccessibilityController } from "../src/ui/AccessibilityController.js";

function createElement() {
	return {
		className: "",
		textContent: "",
		removed: false,
		attributes: {},
		setAttribute(name, value) {
			this.attributes[name] = value;
		},
		remove() {
			this.removed = true;
		},
	};
}

function createRoot(firstMove = { focus: vi.fn() }) {
	return {
		children: [],
		append(child) {
			this.children.push(child);
		},
		contains(child) {
			return this.children.includes(child);
		},
		querySelector(selector) {
			return selector === ".move-card" ? firstMove : null;
		},
		firstMove,
	};
}

describe("AccessibilityController", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("mounts and updates a polite live region", async () => {
		vi.stubGlobal("document", {
			createElement,
			fonts: { ready: Promise.resolve() },
		});
		const root = createRoot();
		const controller = await new AccessibilityController().init(root);

		controller.sync({
			activeStageId: "open-record",
			stages: [{ ...stageManifest.stages[0] }],
		});

		expect(root.children[0].className).toBe("sr-only");
		expect(root.children[0].attributes["aria-live"]).toBe("polite");
		expect(root.children[0].textContent).toContain("Open Record Floor");
	});

	it("focuses the first move and removes the live region on destroy", async () => {
		vi.stubGlobal("document", {
			createElement,
			fonts: { ready: Promise.reject(new Error("font blocked")) },
		});
		const firstMove = { focus: vi.fn() };
		const root = createRoot(firstMove);
		const controller = await new AccessibilityController().init(root);

		controller.focusActiveTask();
		controller.destroy();

		expect(firstMove.focus).toHaveBeenCalledTimes(1);
		expect(root.children[0].removed).toBe(true);
	});
});
