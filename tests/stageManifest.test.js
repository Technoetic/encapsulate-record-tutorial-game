// @MX:NOTE Step050 locks the four-step Encapsulate Record learning arc.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";

describe("stageManifest", () => {
	it("keeps the required four-stage refactoring arc in order", () => {
		expect(stageManifest.stages.map((stage) => stage.id)).toEqual([
			"open-record",
			"wrapper-workshop",
			"access-gates",
			"boundary-guard",
		]);
	});

	it("has one valid expected move and a badge for every stage", () => {
		for (const stage of stageManifest.stages) {
			const expected = stage.moves.find(
				(move) => move.id === stage.expectedMoveId,
			);
			const validMoves = stage.moves.filter((move) => move.valid);

			expect(expected?.valid).toBe(true);
			expect(validMoves).toHaveLength(1);
			expect(stage.badge.id).toBeTruthy();
			expect(stage.badge.label).toBeTruthy();
		}
	});

	it("keeps learner-facing manifest text code-free", () => {
		const text = stageManifest.stages
			.flatMap((stage) => [
				stage.title,
				stage.shortTitle,
				stage.appCase,
				stage.objective,
				stage.plainDefinition,
				stage.badge.label,
				...stage.nodes.map((node) => node.label),
				...stage.routes.map((route) => route.label),
				...stage.moves.flatMap((move) => [
					move.label,
					move.description,
					move.hint,
					move.message,
				]),
			])
			.filter(Boolean)
			.join(" ");

		expect(text).not.toMatch(/\b(const|let|function|class|return)\s|=>|[{};]/);
	});
});
