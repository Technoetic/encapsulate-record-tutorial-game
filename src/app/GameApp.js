// @MX:NOTE Step037 app lifecycle composes injected classes and async initialization.
export class GameApp {
	#root;
	#dataLoader;
	#stageController;
	#world;
	#interactionController;
	#layoutManager;
	#progressStore;
	#accessibilityController;
	#animationController;
	#eventBus;
	#abortController;

	constructor({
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
	}) {
		this.#root = root;
		this.#dataLoader = dataLoader;
		this.#stageController = stageController;
		this.#world = world;
		this.#interactionController = interactionController;
		this.#layoutManager = layoutManager;
		this.#progressStore = progressStore;
		this.#accessibilityController = accessibilityController;
		this.#animationController = animationController;
		this.#eventBus = eventBus;
		this.#abortController = new AbortController();
	}

	async init() {
		await this.#eventBus.init?.();
		const [manifest, progress] = await Promise.all([
			this.#dataLoader.loadStages(this.#abortController.signal),
			this.#progressStore.load(),
		]);

		await this.#stageController.init(manifest, progress);
		await this.#world.loadStage(this.#stageController.getCurrentStage());
		await Promise.all([
			this.#animationController.init(),
			this.#accessibilityController.init(this.#root),
			this.#interactionController.init(this.#root),
		]);
	}

	async start() {
		await Promise.resolve();
		await this.#interactionController.render();
		this.#interactionController.setEnabled(true);
		this.#eventBus.emit("app:ready", {});
	}

	destroy() {
		this.#abortController.abort();
		this.#interactionController.destroy();
		this.#accessibilityController.destroy();
		this.#layoutManager.destroy();
	}
}
