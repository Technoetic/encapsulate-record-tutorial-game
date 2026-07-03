// @MX:NOTE Step037 async data boundary keeps stage loading mockable and deterministic.
import { stageManifest } from "./stageManifest.js";

export class DataLoader {
	#manifest;
	#manifestUrl;

	constructor({ manifest = stageManifest, manifestUrl = null } = {}) {
		this.#manifest = manifest;
		this.#manifestUrl = manifestUrl;
	}

	async loadStages(signal) {
		if (signal?.aborted) {
			throw new Error("Stage loading was cancelled.");
		}

		const response = await fetch(this.#getManifestUrl(), { signal });

		if (!response.ok) {
			throw new Error(`Stage loading failed: ${response.status}`);
		}

		const manifest = await response.json();

		if (signal?.aborted) {
			throw new Error("Stage loading was cancelled.");
		}

		return structuredClone(manifest);
	}

	#getManifestUrl() {
		if (this.#manifestUrl) {
			return this.#manifestUrl;
		}

		const json = JSON.stringify(this.#manifest);
		return `data:application/json;charset=utf-8,${encodeURIComponent(json)}`;
	}
}
