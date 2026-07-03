// @MX:NOTE Step037 translates learner actions into validated route-map moves.
import { getErrorMessage } from "../core/errorMessages.js";
export class InteractionController {
	#root = null;
	#enabled = false;
	#stageController;
	#world;
	#validator;
	#feedbackSystem;
	#layoutManager;
	#progressStore;
	#animationController;
	#accessibilityController;
	#eventBus;
	#currentResult = null;

	constructor({
		stageController,
		world,
		validator,
		feedbackSystem,
		layoutManager,
		progressStore,
		animationController,
		accessibilityController,
		eventBus,
	}) {
		this.#stageController = stageController;
		this.#world = world;
		this.#validator = validator;
		this.#feedbackSystem = feedbackSystem;
		this.#layoutManager = layoutManager;
		this.#progressStore = progressStore;
		this.#animationController = animationController;
		this.#accessibilityController = accessibilityController;
		this.#eventBus = eventBus;
	}

	async init(rootElement) {
		this.#root = rootElement;
		await this.#validator.init?.();
		await this.#layoutManager.init(rootElement, {
			onMove: (moveId) => this.#runAsync(() => this.handleMove(moveId)),
			onStageSelect: (stageId) =>
				this.#runAsync(() => this.handleStageSelect(stageId)),
			onUndo: () => this.#runAsync(() => this.handleUndo()),
			onRetry: () => this.#runAsync(() => this.handleRetry()),
			onContinue: () => this.#runAsync(() => this.handleContinue()),
		});
		return this;
	}

	setEnabled(enabled) {
		this.#enabled = Boolean(enabled);
	}

	async handleMove(moveId) {
		if (!this.#enabled) {
			return;
		}

		const stageConfig = this.#stageController.getCurrentStage();
		const move = this.#createMove(moveId, stageConfig.id);
		const beforeMove = this.#world.getSnapshot();
		const result = this.#validator.validate(move, beforeMove, stageConfig);

		this.#eventBus.emit("move:proposed", move);
		this.#stageController.recordAttempt(stageConfig.id);

		if (result.valid) {
			await this.#completeValidMove(stageConfig, move, result);
		}

		this.#currentResult = result;
		await this.#presentMoveResult(stageConfig, result);
	}

	async handleStageSelect(stageId) {
		if (!this.#enabled) {
			return;
		}

		const selectedStage = this.#stageController.selectStage(stageId);
		await this.#loadSelectedStage(selectedStage);
		this.#feedbackSystem.clear();
		this.#accessibilityController.focusActiveTask();
	}

	async handleUndo() {
		if (!this.#enabled) {
			return;
		}

		this.#world.undoLastMove();
		this.#currentResult = null;
		this.#eventBus.emit("ui:undo", {});
		await this.#render();
		this.#feedbackSystem.showHint(
			"undo",
			"방금 움직임만 되돌렸습니다. 같은 단계에서 다시 골라보세요.",
		);
	}

	async handleRetry() {
		if (!this.#enabled) {
			return;
		}

		this.#world.resetStage();
		this.#currentResult = null;
		this.#eventBus.emit("ui:retry", {});
		await this.#render();
		this.#feedbackSystem.showHint(
			"retry",
			"현재 단계만 다시 시작합니다. 얻은 배지는 그대로 둡니다.",
		);
		this.#accessibilityController.focusActiveTask();
	}

	async handleContinue() {
		if (!this.#enabled || !this.#currentResult?.valid) {
			return;
		}

		const currentStage = this.#stageController.getCurrentStage();
		const nextStage =
			this.#stageController.getNextStage(currentStage.id) ?? currentStage;
		const selectedStage = this.#stageController.selectStage(nextStage.id);
		await this.#loadSelectedStage(selectedStage);
		this.#feedbackSystem.showHint("next", "다음 실험 공간이 열렸습니다.");
		this.#accessibilityController.focusActiveTask();
	}

	async render() {
		await this.#render();
	}

	destroy() {
		this.#layoutManager.destroy();
		this.#root = null;
		this.#enabled = false;
	}

	#createMove(moveId, stageId) {
		return {
			id: moveId,
			stageId,
			inputSource: "ui",
			timestamp: Date.now(),
		};
	}

	async #completeValidMove(stageConfig, move, result) {
		this.#world.applyMove(move);
		const progress = this.#stageController.completeStage(
			stageConfig.id,
			result,
		);
		const saveResult = await this.#progressStore.save(progress);
		if (!saveResult.ok) {
			this.#eventBus.emit("progress:save-failed", saveResult);
		}
	}

	async #presentMoveResult(stageConfig, result) {
		this.#eventBus.emit("move:validated", result);
		await this.#render();
		this.#feedbackSystem.showResult(result);
		await this.#animationController.playCue(result.animationCueId, {
			root: this.#root,
		});

		if (result.valid) {
			this.#eventBus.emit("stage:completed", {
				stageId: stageConfig.id,
				badgeId: result.badgeId,
			});
		}
	}

	async #loadSelectedStage(selectedStage) {
		await this.#world.loadStage(selectedStage);
		this.#currentResult = null;
		this.#eventBus.emit("stage:selected", { stageId: selectedStage.id });
		await this.#render();
	}

	async #render() {
		const snapshot = this.#stageController.getSnapshot(
			this.#world.getSnapshot(),
		);
		this.#layoutManager.render(snapshot);
		const feedbackRoot = this.#layoutManager.getFeedbackRoot();
		if (feedbackRoot) {
			await this.#feedbackSystem.init(feedbackRoot);
		}
		this.#accessibilityController.sync(snapshot);
	}

	#runAsync(task) {
		task().catch((error) => {
			this.#eventBus.emit("ui:error", {
				message: getErrorMessage(error, "Unexpected UI error."),
			});
			console.error(error);
		});
	}
}
