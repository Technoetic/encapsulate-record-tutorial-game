// @MX:NOTE Step050 expands validation coverage for unknown and unsafe moves.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { MoveValidator } from "../src/rules/MoveValidator.js";
import { createInitialWorld } from "../src/world/worldSnapshots.js";

describe("MoveValidator extended", () => {
	const stage = stageManifest.stages[0];
	const world = createInitialWorld(stage);

	it("returns an unknown-move result for unavailable actions", async () => {
		const validator = new MoveValidator();
		await validator.init();

		const result = validator.validate({ id: "ghost" }, world, stage);

		expect(result).toMatchObject({
			valid: false,
			reasonId: "unknown-move",
			animationCueId: "nudge",
		});
	});

	it("reports inspected routes for unsafe visible moves", () => {
		const validator = new MoveValidator();
		const result = validator.validate(
			{ id: "rename-visible-label" },
			world,
			stage,
		);

		expect(result).toMatchObject({
			valid: false,
			reasonId: "unsafe-move",
			moveId: "rename-visible-label",
			stageId: stage.id,
			inspectedRoutes: stage.routes.length,
		});
	});
});
