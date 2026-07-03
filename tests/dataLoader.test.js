// @MX:NOTE Step050 covers async manifest loading, fetch failure, and abort guards.
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataLoader } from "../src/data/DataLoader.js";

describe("DataLoader", () => {
	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("returns a cloned manifest from the default data URL", async () => {
		const manifest = { title: "Test Lab", stages: [{ id: "one" }] };
		const loader = new DataLoader({ manifest });

		const loaded = await loader.loadStages();
		loaded.stages[0].id = "changed";

		expect(loaded).toEqual({ title: "Test Lab", stages: [{ id: "changed" }] });
		expect(manifest.stages[0].id).toBe("one");
	});

	it("throws when the fetch response is not ok", async () => {
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => ({
				ok: false,
				status: 503,
				json: async () => ({}),
			})),
		);
		const loader = new DataLoader({ manifestUrl: "https://example.invalid/x" });

		await expect(loader.loadStages()).rejects.toThrow(
			"Stage loading failed: 503",
		);
	});

	it("checks abort state before and after network parsing", async () => {
		const preAbort = new AbortController();
		preAbort.abort();
		await expect(new DataLoader().loadStages(preAbort.signal)).rejects.toThrow(
			"Stage loading was cancelled.",
		);

		const postAbort = new AbortController();
		vi.stubGlobal(
			"fetch",
			vi.fn(async () => ({
				ok: true,
				status: 200,
				json: async () => {
					postAbort.abort();
					return { stages: [] };
				},
			})),
		);

		await expect(
			new DataLoader({ manifestUrl: "https://example.invalid/y" }).loadStages(
				postAbort.signal,
			),
		).rejects.toThrow("Stage loading was cancelled.");
	});
});
