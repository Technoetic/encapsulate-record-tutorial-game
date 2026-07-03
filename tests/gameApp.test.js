// @MX:NOTE Step050 verifies the app lifecycle orchestrates injected services.
import { describe, expect, it, vi } from "vitest";
import { GameApp } from "../src/app/GameApp.js";
import { stageManifest } from "../src/data/stageManifest.js";

describe("GameApp", () => {
	it("initializes dependencies, renders, enables interaction, and emits ready", async () => {
		const order = [];
		let capturedSignal = null;
		const stage = stageManifest.stages[0];
		const eventBus = {
			init: vi.fn(async () => order.push("eventBus")),
			emit: vi.fn((type) => order.push(type)),
		};
		const interactionController = {
			init: vi.fn(async () => order.push("interaction:init")),
			render: vi.fn(async () => order.push("interaction:render")),
			setEnabled: vi.fn((enabled) => order.push(`enabled:${enabled}`)),
			destroy: vi.fn(),
		};
		const app = new GameApp({
			root: { id: "app" },
			dataLoader: {
				loadStages: vi.fn(async (signal) => {
					capturedSignal = signal;
					order.push("loadStages");
					return stageManifest;
				}),
			},
			progressStore: {
				load: vi.fn(async () => {
					order.push("progress");
					return {};
				}),
			},
			stageController: {
				init: vi.fn(async () => order.push("stage:init")),
				getCurrentStage: vi.fn(() => stage),
			},
			world: {
				loadStage: vi.fn(async () => order.push("world:load")),
			},
			interactionController,
			layoutManager: { destroy: vi.fn() },
			accessibilityController: {
				init: vi.fn(async () => order.push("a11y:init")),
				destroy: vi.fn(),
			},
			animationController: {
				init: vi.fn(async () => order.push("animation:init")),
			},
			eventBus,
		});

		await app.init();
		await app.start();

		expect(capturedSignal.aborted).toBe(false);
		expect(order).toEqual(
			expect.arrayContaining([
				"eventBus",
				"loadStages",
				"progress",
				"stage:init",
				"world:load",
				"interaction:init",
				"interaction:render",
				"enabled:true",
				"app:ready",
			]),
		);
		expect(eventBus.emit).toHaveBeenCalledWith("app:ready", {});
	});

	it("aborts loading and destroys UI services", async () => {
		let capturedSignal = null;
		const interactionController = { init: vi.fn(), destroy: vi.fn() };
		const accessibilityController = { init: vi.fn(), destroy: vi.fn() };
		const layoutManager = { destroy: vi.fn() };
		const app = new GameApp({
			root: {},
			dataLoader: {
				loadStages: vi.fn(async (signal) => {
					capturedSignal = signal;
					return stageManifest;
				}),
			},
			progressStore: { load: vi.fn(async () => ({})) },
			stageController: {
				init: vi.fn(),
				getCurrentStage: vi.fn(() => stageManifest.stages[0]),
			},
			world: { loadStage: vi.fn() },
			interactionController,
			layoutManager,
			accessibilityController,
			animationController: { init: vi.fn() },
			eventBus: { init: vi.fn(), emit: vi.fn() },
		});

		await app.init();
		app.destroy();

		expect(capturedSignal.aborted).toBe(true);
		expect(interactionController.destroy).toHaveBeenCalledTimes(1);
		expect(accessibilityController.destroy).toHaveBeenCalledTimes(1);
		expect(layoutManager.destroy).toHaveBeenCalledTimes(1);
	});
});
