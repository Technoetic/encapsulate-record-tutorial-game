// @MX:NOTE Step037 storage tests verify optional localStorage fallback behavior.
import { describe, expect, it } from "vitest";
import { ProgressStore } from "../src/state/ProgressStore.js";

describe("ProgressStore", () => {
	it("falls back to memory when storage throws", async () => {
		const brokenStorage = {
			getItem() {
				throw new Error("blocked");
			},
			setItem() {
				throw new Error("blocked");
			},
			removeItem() {
				throw new Error("blocked");
			},
		};
		const store = new ProgressStore({ storage: brokenStorage });

		const loaded = await store.load();
		const saveResult = await store.save({
			...loaded,
			completedStageIds: ["open-record"],
		});

		expect(loaded.activeStageId).toBe("open-record");
		expect(saveResult.ok).toBe(false);
	});

	it("stores progress when storage is available", async () => {
		const memory = new Map();
		const storage = {
			getItem(key) {
				return memory.get(key) ?? null;
			},
			setItem(key, value) {
				memory.set(key, value);
			},
			removeItem(key) {
				memory.delete(key);
			},
		};
		const store = new ProgressStore({ storage });

		await store.save({
			activeStageId: "wrapper-workshop",
			completedStageIds: ["open-record"],
		});
		const loaded = await store.load();

		expect(loaded.activeStageId).toBe("wrapper-workshop");
		expect(loaded.completedStageIds).toEqual(["open-record"]);
	});
});
