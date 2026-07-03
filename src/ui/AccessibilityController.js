// @MX:NOTE Step037 keeps Route-Map Lab usable by keyboard and assistive tech.
export class AccessibilityController {
	#root = null;
	#liveRegion = null;

	async init(rootElement) {
		this.#root = rootElement;
		this.#liveRegion = document.createElement("div");
		this.#liveRegion.className = "sr-only";
		this.#liveRegion.setAttribute("aria-live", "polite");
		this.#root.append(this.#liveRegion);

		try {
			await (document.fonts?.ready ?? Promise.resolve());
		} catch {
			// Font readiness is a visual enhancement; live region is already mounted.
		}

		return this;
	}

	sync(snapshot) {
		if (!this.#liveRegion) {
			return;
		}

		if (this.#root && !this.#root.contains(this.#liveRegion)) {
			this.#root.append(this.#liveRegion);
		}

		const activeStage = snapshot.stages.find(
			(stage) => stage.id === snapshot.activeStageId,
		);
		this.#liveRegion.textContent = `${activeStage.title}. ${activeStage.objective}`;
	}

	focusActiveTask() {
		const firstMove = this.#root?.querySelector(".move-card");
		firstMove?.focus();
	}

	destroy() {
		this.#liveRegion?.remove();
		this.#root = null;
		this.#liveRegion = null;
	}
}
