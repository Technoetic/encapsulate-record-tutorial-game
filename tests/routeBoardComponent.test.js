// @MX:NOTE Step050 checks route-board visual grammar remains code-free.
import { describe, expect, it } from "vitest";
import { stageManifest } from "../src/data/stageManifest.js";
import { RouteBoardComponent } from "../src/ui/components/RouteBoardComponent.js";
import { createInitialWorld } from "../src/world/worldSnapshots.js";

describe("RouteBoardComponent", () => {
	it("renders route lanes, state legend, and selected move", async () => {
		const component = await new RouteBoardComponent().init();
		const activeStage = stageManifest.stages[0];
		const world = {
			...createInitialWorld(activeStage),
			selectedMoveId: activeStage.expectedMoveId,
		};

		const html = component.render({ activeStage, world });

		expect(html).toContain("route-board");
		expect(html).toContain("map-lane is-danger");
		expect(html).toContain("state-legend");
		expect(html).toContain("move-card is-selected");
		expect(html).toContain("안전 연결");
	});

	it("does not render source-code snippets as learner text", async () => {
		const component = await new RouteBoardComponent().init();
		const activeStage = stageManifest.stages[0];
		const html = component.render({
			activeStage,
			world: createInitialWorld(activeStage),
		});

		expect(html).not.toMatch(/\b(const|let|function|class|return)\s|=>/);
	});
});
