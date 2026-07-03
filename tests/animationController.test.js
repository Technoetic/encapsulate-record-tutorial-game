// @MX:NOTE Step050 verifies reduced-motion guards and transient route cues.
import { afterEach, describe, expect, it, vi } from "vitest";
import { AnimationController } from "../src/ui/AnimationController.js";

describe("AnimationController", () => {
	afterEach(() => {
		vi.useRealTimers();
		vi.unstubAllGlobals();
	});

	it("sets and clears a route-board cue", async () => {
		vi.useFakeTimers();
		vi.stubGlobal("matchMedia", () => ({ matches: false }));
		const target = { dataset: {} };
		const root = { querySelector: () => target };
		const controller = await new AnimationController().init();

		const cue = controller.playCue("success", { root });
		expect(target.dataset.cue).toBe("success");
		await vi.advanceTimersByTimeAsync(180);
		await cue;

		expect(target.dataset.cue).toBeUndefined();
	});

	it("skips cues when reduced motion is enabled or target is missing", async () => {
		vi.stubGlobal("matchMedia", () => ({ matches: true }));
		const target = { dataset: {} };
		const controller = await new AnimationController().init();

		await controller.playCue("success", {
			root: { querySelector: () => target },
		});
		expect(target.dataset.cue).toBeUndefined();

		controller.setReducedMotion(false);
		await controller.playCue("success", {
			root: { querySelector: () => null },
		});
		expect(target.dataset.cue).toBeUndefined();
	});
});
