// @MX:NOTE Step050 covers corrupt storage, deduping, and clear fallback behavior.
import { describe, expect, it } from "vitest";
import { ProgressStore } from "../src/state/ProgressStore.js";

describe("ProgressStore extended", () => {
	it("falls back to memory when stored JSON is corrupt", async () => {
		const storage = {
			getItem() {
				return "{not-json";
			},
			setItem() {},
			removeItem() {},
		};
		const store = new ProgressStore({ storage });

		const loaded = await store.load();

		expect(loaded.activeStageId).toBe("open-record");
		expect(loaded.completedStageIds).toEqual([]);
	});

	it("normalizes duplicate completed stages before saving", async () => {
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
			completedStageIds: ["open-record", "open-record"],
		});

		expect((await store.load()).completedStageIds).toEqual(["open-record"]);
	});

	it("clears memory fallback even when removeItem throws", async () => {
		const storage = {
			getItem() {
				return null;
			},
			setItem() {
				throw new Error("blocked");
			},
			removeItem() {
				throw new Error("blocked");
			},
		};
		const store = new ProgressStore({ storage });

		await store.save({ activeStageId: "wrapper-workshop" });
		await store.clear();

		expect((await store.load()).activeStageId).toBe("open-record");
	});
});
