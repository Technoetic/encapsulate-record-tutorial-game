// @MX:NOTE Step037 owns visual route graph state and exposes snapshots only.
import {
	applyMoveEffects,
	cloneSnapshot,
	createInitialWorld,
} from "./worldSnapshots.js";

export class RouteGraphWorld {
	#stageConfig = null;
	#state = null;
	#history = [];

	async loadStage(stageConfig) {
		await Promise.resolve();
		this.#stageConfig = cloneSnapshot(stageConfig);
		this.#state = createInitialWorld(stageConfig);
		this.#history = [];
		return this.getSnapshot();
	}

	getSnapshot() {
		return cloneSnapshot(this.#state);
	}

	applyMove(move) {
		this.#assertReady();
		const moveConfig = this.#stageConfig.moves.find(
			(candidate) => candidate.id === move.id,
		);

		if (!moveConfig) {
			return this.getSnapshot();
		}

		this.#history.push(cloneSnapshot(this.#state));
		this.#state = applyMoveEffects(this.#state, moveConfig);

		return this.getSnapshot();
	}

	undoLastMove() {
		this.#assertReady();

		if (this.#history.length > 0) {
			this.#state = this.#history.pop();
		}

		return this.getSnapshot();
	}

	resetStage() {
		this.#assertReady();
		this.#state = createInitialWorld(this.#stageConfig);
		this.#history = [];

		return this.getSnapshot();
	}

	#assertReady() {
		if (!this.#stageConfig || !this.#state) {
			throw new Error("RouteGraphWorld must load a stage before use.");
		}
	}
}
