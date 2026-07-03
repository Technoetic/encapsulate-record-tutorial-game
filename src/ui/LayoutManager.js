// @MX:NOTE Step037 snapshot renderer for the Route-Map Lab workbench.
import { ActionRowComponent } from "./components/ActionRowComponent.js";
import { FeedbackPanelComponent } from "./components/FeedbackPanelComponent.js";
import { HeaderComponent } from "./components/HeaderComponent.js";
import { RouteBoardComponent } from "./components/RouteBoardComponent.js";
import { StagePanelComponent } from "./components/StagePanelComponent.js";

export class LayoutManager {
	#root = null;
	#onMove = null;
	#onStageSelect = null;
	#onUndo = null;
	#onRetry = null;
	#onContinue = null;
	#headerComponent = new HeaderComponent();
	#stagePanelComponent = new StagePanelComponent();
	#routeBoardComponent = new RouteBoardComponent();
	#feedbackPanelComponent = new FeedbackPanelComponent();
	#actionRowComponent = new ActionRowComponent();

	async init(rootElement, handlers = {}) {
		await Promise.all([
			this.#headerComponent.init(),
			this.#stagePanelComponent.init(),
			this.#routeBoardComponent.init(),
			this.#feedbackPanelComponent.init(),
			this.#actionRowComponent.init(),
		]);
		this.#root = rootElement;
		this.#onMove = handlers.onMove ?? (() => {});
		this.#onStageSelect = handlers.onStageSelect ?? (() => {});
		this.#onUndo = handlers.onUndo ?? (() => {});
		this.#onRetry = handlers.onRetry ?? (() => {});
		this.#onContinue = handlers.onContinue ?? (() => {});
		this.#root.addEventListener("click", this.#handleClick);
		return this;
	}

	render(snapshot) {
		if (!this.#root) {
			return;
		}
		const focusTarget = this.#getCurrentFocusTarget();

		const activeStage = snapshot.stages.find(
			(stage) => stage.id === snapshot.activeStageId,
		);
		const world = snapshot.world;
		const badges = snapshot.stages
			.filter((stage) => stage.earnedBadge)
			.map((stage) => `<span class="badge">${stage.earnedBadge.label}</span>`)
			.join("");
		const primaryMove =
			activeStage.moves.find(
				(move) => move.id === activeStage.expectedMoveId,
			) ?? activeStage.moves[0];

		this.#root.innerHTML = `
      <div class="app-shell">
        ${this.#headerComponent.render({ title: snapshot.title, stages: snapshot.stages, badges })}
        <main class="workbench">
          ${this.#stagePanelComponent.render({ activeStage, stages: snapshot.stages, primaryMove })}
          ${this.#routeBoardComponent.render({ activeStage, world })}
          ${this.#actionRowComponent.render({ completedMoveId: world.completedMoveId })}
          ${this.#feedbackPanelComponent.render({ activeStage, world, badges })}
        </main>
      </div>
    `;
		this.#restoreFocus(focusTarget);
	}

	getFeedbackRoot() {
		return this.#root?.querySelector("#feedback-root") ?? null;
	}

	destroy() {
		this.#root?.removeEventListener("click", this.#handleClick);
		this.#root = null;
	}

	#handleClick = (event) => {
		const moveButton = event.target.closest("[data-move-id]");
		const stageButton = event.target.closest("[data-stage-id]");
		const actionButton = event.target.closest("[data-action]");

		if (moveButton) {
			this.#onMove(moveButton.dataset.moveId);
			return;
		}

		if (stageButton) {
			this.#onStageSelect(stageButton.dataset.stageId);
			return;
		}

		if (!actionButton) {
			return;
		}

		const action = actionButton.dataset.action;

		if (action === "undo") this.#onUndo();
		if (action === "retry") this.#onRetry();
		if (action === "continue") this.#onContinue();
	};

	#getCurrentFocusTarget() {
		if (!this.#root || typeof this.#root.contains !== "function") {
			return null;
		}

		const activeElement = this.#root.ownerDocument?.activeElement;
		if (!activeElement || !this.#root.contains(activeElement)) {
			return null;
		}

		for (const attribute of ["data-move-id", "data-stage-id", "data-action"]) {
			const value = activeElement.getAttribute?.(attribute);
			if (value) {
				return { attribute, value };
			}
		}

		return null;
	}

	#restoreFocus(focusTarget) {
		if (
			!focusTarget ||
			!this.#root ||
			typeof this.#root.querySelectorAll !== "function"
		) {
			return;
		}

		const candidates = this.#root.querySelectorAll(
			`[${focusTarget.attribute}]`,
		);
		const focusElement = [...candidates].find(
			(element) =>
				element.getAttribute(focusTarget.attribute) === focusTarget.value,
		);

		if (
			!focusElement ||
			focusElement.hasAttribute("disabled") ||
			typeof focusElement.focus !== "function"
		) {
			return;
		}

		focusElement.focus({ preventScroll: true });
	}
}
