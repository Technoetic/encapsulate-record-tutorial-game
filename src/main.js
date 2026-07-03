// @MX:NOTE Step037 composition root wires the Vanilla JS tutorial game.
import "./main.css";
import { GameApp } from "./app/GameApp.js";
import { EventBus } from "./core/EventBus.js";
import { getErrorMessage } from "./core/errorMessages.js";
import { DataLoader } from "./data/DataLoader.js";
import { InteractionController } from "./input/InteractionController.js";
import { MoveValidator } from "./rules/MoveValidator.js";
import { ProgressStore } from "./state/ProgressStore.js";
import { StageController } from "./state/StageController.js";
import { AccessibilityController } from "./ui/AccessibilityController.js";
import { AnimationController } from "./ui/AnimationController.js";
import { FeedbackSystem } from "./ui/FeedbackSystem.js";
import { LayoutManager } from "./ui/LayoutManager.js";
import { RouteGraphWorld } from "./world/RouteGraphWorld.js";

const root = document.querySelector("#app");
if (!root) {
	console.error(new Error("App root #app not found."));
} else {
	const eventBus = new EventBus();
	const dataLoader = new DataLoader();
	const stageController = new StageController();
	const world = new RouteGraphWorld();
	const validator = new MoveValidator();
	const feedbackSystem = new FeedbackSystem();
	const layoutManager = new LayoutManager();
	const progressStore = new ProgressStore();
	const accessibilityController = new AccessibilityController();
	const animationController = new AnimationController();

	const interactionController = new InteractionController({
		stageController,
		world,
		validator,
		feedbackSystem,
		layoutManager,
		progressStore,
		animationController,
		accessibilityController,
		eventBus,
	});

	const app = new GameApp({
		root,
		dataLoader,
		stageController,
		world,
		interactionController,
		layoutManager,
		progressStore,
		accessibilityController,
		animationController,
		eventBus,
	});

	try {
		await app.init();
		await app.start();
	} catch (error) {
		root.innerHTML = `
      <main class="startup-error">
        <h1>Encapsulate Record Lab</h1>
        <p>실험 공간을 여는 중 문제가 생겼습니다. 새로고침 후 다시 시도해 주세요.</p>
      </main>
    `;
		console.error(getErrorMessage(error, "Application startup failed."), error);
	}

	globalThis.addEventListener("beforeunload", () => app.destroy(), {
		once: true,
	});
}
