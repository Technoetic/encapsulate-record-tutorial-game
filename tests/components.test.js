// @MX:NOTE Step050 covers small render-only UI components as stable HTML contracts.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { ActionRowComponent } from "../src/ui/components/ActionRowComponent.js";
import { FeedbackPanelComponent } from "../src/ui/components/FeedbackPanelComponent.js";
import { HeaderComponent } from "../src/ui/components/HeaderComponent.js";
import { StagePanelComponent } from "../src/ui/components/StagePanelComponent.js";
import { createInitialWorld } from "../src/world/worldSnapshots.js";

const activeStage = {
	...stageManifest.stages[0],
	status: "active",
	attempts: 2,
	earnedBadge: null,
};
const stages = [
	activeStage,
	{ ...stageManifest.stages[1], status: "locked", earnedBadge: null },
];

describe("render-only components", () => {
	it("renders header progress and empty badge state", async () => {
		const component = await new HeaderComponent().init();

		const html = component.render({
			title: stageManifest.title,
			stages,
			badges: "",
		});

		expect(html).toContain("Encapsulate Record Lab");
		expect(html).toContain('data-stage-id="open-record"');
		expect(html).toContain("disabled");
		expect(html).toContain("배지 없음");
	});

	it("renders stage context and current move", async () => {
		const component = await new StagePanelComponent().init();
		const html = component.render({
			activeStage,
			stages,
			primaryMove: activeStage.moves[0],
		});

		expect(html).toContain("앱 사례");
		expect(html).toContain(activeStage.appCase);
		expect(html).toContain(activeStage.moves[0].label);
	});

	it("renders feedback fallback before and after a completed move", async () => {
		const component = await new FeedbackPanelComponent().init();
		const world = createInitialWorld(activeStage);

		const before = component.render({ activeStage, world, badges: "" });
		const after = component.render({
			activeStage,
			world: { ...world, completedMoveId: activeStage.expectedMoveId },
			badges: '<span class="badge">위험 길 발견</span>',
		});

		expect(before).toContain("첫 움직임을 골라보세요");
		expect(after).toContain("다음 실험을 열 수 있어요");
		expect(after).toContain("위험 길 발견");
	});

	it("enables continue only after a completed move", async () => {
		const component = await new ActionRowComponent().init();

		expect(component.render({ completedMoveId: null })).toContain(
			'data-action="continue" disabled',
		);
		expect(component.render({ completedMoveId: "move" })).toContain(
			'data-action="continue" >다음',
		);
	});
});
