// @MX:NOTE Step037 stage tests protect unlock and continue-ready behavior.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { StageController } from "../src/state/StageController.js";

describe("StageController", () => {
	it("keeps later stages locked until the previous stage is complete", async () => {
		const controller = new StageController();
		await controller.init(stageManifest, {});

		const selected = controller.selectStage("access-gates");

		expect(selected.id).toBe("open-record");
	});

	it("completes the current stage without auto-advancing the board", async () => {
		const controller = new StageController();
		const firstStage = stageManifest.stages[0];
		await controller.init(stageManifest, {});

		controller.recordAttempt(firstStage.id);
		controller.completeStage(firstStage.id, {
			badgeId: firstStage.badge.id,
			badgeLabel: firstStage.badge.label,
		});

		expect(controller.getCurrentStage().id).toBe(firstStage.id);
		expect(controller.getNextStage().id).toBe("wrapper-workshop");
		expect(controller.getSnapshot().stages[0].status).toBe("complete");
	});
});
