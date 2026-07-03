// @MX:NOTE Step037 validation tests keep the tutorial rules deterministic.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { MoveValidator } from "../src/rules/MoveValidator.js";
import { RouteGraphWorld } from "../src/world/RouteGraphWorld.js";

describe("MoveValidator", () => {
	it("accepts the expected safe move for the first stage", async () => {
		const stage = stageManifest.stages[0];
		const world = new RouteGraphWorld();
		const validator = new MoveValidator();

		await validator.init();
		await world.loadStage(stage);

		const result = validator.validate(
			{ id: stage.expectedMoveId },
			world.getSnapshot(),
			stage,
		);

		expect(result.valid).toBe(true);
		expect(result.badgeId).toBe(stage.badge.id);
	});

	it("rejects a visible but unsafe move with a beginner hint", async () => {
		const stage = stageManifest.stages[0];
		const world = new RouteGraphWorld();
		const validator = new MoveValidator();

		await validator.init();
		await world.loadStage(stage);

		const result = validator.validate(
			{ id: "rename-visible-label" },
			world.getSnapshot(),
			stage,
		);

		expect(result.valid).toBe(false);
		expect(result.message).toContain("길");
	});
});
