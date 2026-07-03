// @MX:NOTE Step037 centralizes motion preferences and short visual cues.
export class AnimationController {
	#reducedMotion = false;

	async init() {
		await Promise.resolve();
		this.#reducedMotion =
			globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ??
			false;
		return this;
	}

	async playCue(cueId, { root = document } = {}) {
		if (this.#reducedMotion) {
			return;
		}

		const target = /** @type {HTMLElement | null} */ (
			root.querySelector(".route-board")
		);
		if (!target) {
			return;
		}

		target.dataset.cue = cueId;
		await new Promise((resolve) => globalThis.setTimeout(resolve, 180));
		delete target.dataset.cue;
	}

	setReducedMotion(enabled) {
		this.#reducedMotion = Boolean(enabled);
	}
}
