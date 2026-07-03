// @MX:NOTE Step037 tiny EventTarget wrapper for explicit app events without global state.
export class EventBus {
	#target;

	constructor(target = new EventTarget()) {
		this.#target = target;
	}

	async init() {
		await Promise.resolve();
		return this;
	}

	on(type, handler) {
		const listener = (event) => handler(event.detail);
		this.#target.addEventListener(type, listener);

		return () => {
			this.#target.removeEventListener(type, listener);
		};
	}

	emit(type, detail = {}) {
		this.#target.dispatchEvent(new CustomEvent(type, { detail }));
	}
}
