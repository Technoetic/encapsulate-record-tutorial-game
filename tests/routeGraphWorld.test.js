// @MX:NOTE Step050 expands route graph tests for no-op moves and reset history.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { RouteGraphWorld } from "../src/world/RouteGraphWorld.js";

describe("RouteGraphWorld", () => {
	const stage = stageManifest.stages[0];

	it("ignores unknown moves while preserving the loaded snapshot", async () => {
		const world = new RouteGraphWorld();
		await world.loadStage(stage);

		const before = world.getSnapshot();
		const after = world.applyMove({ id: "missing" });

		expect(after).toEqual(before);
	});

	it("undoes the last move and resets the current stage", async () => {
		const world = new RouteGraphWorld();
		await world.loadStage(stage);
		world.applyMove({ id: stage.expectedMoveId });

		expect(world.getSnapshot().completedMoveId).toBe(stage.expectedMoveId);
		world.undoLastMove();
		expect(world.getSnapshot().completedMoveId).toBeNull();

		world.applyMove({ id: stage.expectedMoveId });
		world.resetStage();
		expect(world.getSnapshot().completedMoveId).toBeNull();
		expect(world.getSnapshot().routes[0].state).toBe(stage.routes[0].state);
	});

	it("guards mutating operations before a stage is loaded", () => {
		const world = new RouteGraphWorld();

		expect(() => world.applyMove({ id: "x" })).toThrow(
			"RouteGraphWorld must load a stage before use.",
		);
		expect(() => world.undoLastMove()).toThrow(
			"RouteGraphWorld must load a stage before use.",
		);
		expect(() => world.resetStage()).toThrow(
			"RouteGraphWorld must load a stage before use.",
		);
	});
});
