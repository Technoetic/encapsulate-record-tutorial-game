// @MX:NOTE Step037 manages stage unlocks, attempts, and badges without DOM ownership.
export class StageController {
	#manifest = null;
	#progress = null;

	async init(manifest, progress) {
		await Promise.resolve();
		this.#manifest = manifest;
		this.#progress = this.#normalizeProgress(progress);
		return this;
	}

	selectStage(stageId) {
		this.#assertReady();
		const stage = this.getStage(stageId);

		if (!this.#isUnlocked(stage.id)) {
			return this.getCurrentStage();
		}

		this.#progress.activeStageId = stage.id;
		this.#touch();

		return this.getCurrentStage();
	}

	completeStage(stageId, result) {
		this.#assertReady();
		const stage = this.getStage(stageId);
		const completed = new Set(this.#progress.completedStageIds);

		completed.add(stage.id);
		this.#progress.completedStageIds = Array.from(completed);
		this.#progress.badgesByStage[stage.id] = {
			id: result.badgeId ?? stage.badge.id,
			label: result.badgeLabel ?? stage.badge.label,
		};

		this.#progress.activeStageId = stage.id;
		this.#touch();

		return this.getProgressSnapshot();
	}

	recordAttempt(stageId) {
		this.#assertReady();
		const current = this.#progress.attemptsByStage[stageId] ?? 0;
		this.#progress.attemptsByStage[stageId] = current + 1;
		this.#touch();

		return this.getProgressSnapshot();
	}

	getStage(stageId) {
		this.#assertReady();
		const stage = this.#manifest.stages.find(
			(candidate) => candidate.id === stageId,
		);

		if (!stage) {
			throw new Error(`Unknown stage: ${stageId}`);
		}

		return stage;
	}

	getCurrentStage() {
		this.#assertReady();
		return this.getStage(this.#progress.activeStageId);
	}

	getNextStage(stageId = this.#progress.activeStageId) {
		this.#assertReady();
		const stageIndex = this.#manifest.stages.findIndex(
			(stage) => stage.id === stageId,
		);
		return this.#manifest.stages[stageIndex + 1] ?? null;
	}

	getProgressSnapshot() {
		this.#assertReady();
		return structuredClone(this.#progress);
	}

	getSnapshot(worldSnapshot = null) {
		this.#assertReady();

		return {
			title: this.#manifest.title,
			activeStageId: this.#progress.activeStageId,
			stages: this.#manifest.stages.map((stage) => ({
				...stage,
				status: this.#getStatus(stage.id),
				attempts: this.#progress.attemptsByStage[stage.id] ?? 0,
				earnedBadge: this.#progress.badgesByStage[stage.id] ?? null,
			})),
			progress: this.getProgressSnapshot(),
			world: worldSnapshot,
		};
	}

	#normalizeProgress(progress = {}) {
		const activeStageId = progress.activeStageId ?? this.#manifest.stages[0].id;

		return {
			schemaVersion: 1,
			activeStageId,
			completedStageIds: Array.from(new Set(progress.completedStageIds ?? [])),
			badgesByStage: { ...(progress.badgesByStage ?? {}) },
			attemptsByStage: { ...(progress.attemptsByStage ?? {}) },
			updatedAt: progress.updatedAt ?? new Date().toISOString(),
		};
	}

	#getStatus(stageId) {
		if (this.#progress.completedStageIds.includes(stageId)) {
			return "complete";
		}

		if (this.#progress.activeStageId === stageId) {
			return "active";
		}

		return this.#isUnlocked(stageId) ? "available" : "locked";
	}

	#isUnlocked(stageId) {
		const stageIndex = this.#manifest.stages.findIndex(
			(stage) => stage.id === stageId,
		);

		if (stageIndex <= 0) {
			return true;
		}

		const previousStage = this.#manifest.stages[stageIndex - 1];
		return this.#progress.completedStageIds.includes(previousStage.id);
	}

	#touch() {
		this.#progress.updatedAt = new Date().toISOString();
	}

	#assertReady() {
		if (!this.#manifest || !this.#progress) {
			throw new Error("StageController must be initialized before use.");
		}
	}
}
