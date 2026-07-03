// @MX:NOTE Step037 localStorage adapter with memory fallback for safe retry progress.
const DEFAULT_PROGRESS = {
	schemaVersion: 1,
	activeStageId: "open-record",
	completedStageIds: [],
	badgesByStage: {},
	attemptsByStage: {},
	updatedAt: null,
};

export class ProgressStore {
	#key;
	#storage;
	#memoryProgress;

	constructor({
		key = "encapsulate-record.progress.v1",
		storage = globalThis.localStorage,
	} = {}) {
		this.#key = key;
		this.#storage = storage;
		this.#memoryProgress = structuredClone(DEFAULT_PROGRESS);
	}

	async load() {
		await Promise.resolve();

		try {
			const raw = this.#storage?.getItem(this.#key);
			if (!raw) {
				return structuredClone(this.#memoryProgress);
			}

			return this.#normalize(JSON.parse(raw));
		} catch {
			return structuredClone(this.#memoryProgress);
		}
	}

	async save(progress) {
		await Promise.resolve();
		const normalized = this.#normalize(progress);
		this.#memoryProgress = structuredClone(normalized);

		try {
			this.#storage?.setItem(this.#key, JSON.stringify(normalized));
			return { ok: true };
		} catch {
			return { ok: false, reason: "storage-unavailable" };
		}
	}

	async clear() {
		await Promise.resolve();
		this.#memoryProgress = structuredClone(DEFAULT_PROGRESS);

		try {
			this.#storage?.removeItem(this.#key);
		} catch {
			// Memory fallback already cleared.
		}
	}

	#normalize(progress = {}) {
		return {
			schemaVersion: 1,
			activeStageId: progress.activeStageId ?? DEFAULT_PROGRESS.activeStageId,
			completedStageIds: Array.from(new Set(progress.completedStageIds ?? [])),
			badgesByStage: { ...(progress.badgesByStage ?? {}) },
			attemptsByStage: { ...(progress.attemptsByStage ?? {}) },
			updatedAt: progress.updatedAt ?? new Date().toISOString(),
		};
	}
}
