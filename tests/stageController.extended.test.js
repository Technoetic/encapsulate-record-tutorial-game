// @MX:NOTE Step050 covers StageController error and progress edge cases.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { StageController } from "../src/state/StageController.js";

describe("StageController extended", () => {
	it("throws for unknown stages after initialization", async () => {
		const controller = new StageController();
		await controller.init(stageManifest, {});

		expect(() => controller.getStage("missing")).toThrow(
			"Unknown stage: missing",
		);
	});

	it("deduplicates completed stages and records badge fallbacks", async () => {
		const controller = new StageController();
		const stage = stageManifest.stages[0];
		await controller.init(stageManifest, {
			completedStageIds: [stage.id, stage.id],
		});

		const progress = controller.completeStage(stage.id, {});

		expect(progress.completedStageIds).toEqual([stage.id]);
		expect(progress.badgesByStage[stage.id]).toEqual(stage.badge);
	});

	it("marks the next stage available after completion", async () => {
		const controller = new StageController();
		const stage = stageManifest.stages[0];
		await controller.init(stageManifest, {});

		controller.completeStage(stage.id, {
			badgeId: stage.badge.id,
			badgeLabel: stage.badge.label,
		});

		const snapshot = controller.getSnapshot();
		expect(snapshot.stages[1].status).toBe("available");
		expect(snapshot.stages[2].status).toBe("locked");
	});
});
