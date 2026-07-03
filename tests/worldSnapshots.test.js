// @MX:NOTE Step050 protects pure world snapshot helpers from mutation leakage.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import {
	applyMoveEffects,
	cloneSnapshot,
	createInitialWorld,
} from "../src/world/worldSnapshots.js";

describe("worldSnapshots", () => {
	const stage = stageManifest.stages[0];

	it("creates an initial world detached from the manifest", () => {
		const world = createInitialWorld(stage);
		world.nodes[0].label = "changed";

		expect(world.stageId).toBe(stage.id);
		expect(world.selectedMoveId).toBeNull();
		expect(world.completedMoveId).toBeNull();
		expect(stage.nodes[0].label).toBe("설정 화면");
	});

	it("applies route and node effects without mutating prior state", () => {
		const world = createInitialWorld(stage);
		const move = stage.moves.find((candidate) => candidate.valid);

		const next = applyMoveEffects(world, move);

		expect(next.selectedMoveId).toBe(move.id);
		expect(next.completedMoveId).toBe(move.id);
		expect(
			next.routes.find((route) => route.id === "settings-direct").state,
		).toBe("blocked");
		expect(
			world.routes.find((route) => route.id === "settings-direct").state,
		).toBe("danger");
	});

	it("clones nested values", () => {
		const source = { nested: { value: 1 } };
		const cloned = cloneSnapshot(source);
		cloned.nested.value = 2;

		expect(source.nested.value).toBe(1);
	});
});
