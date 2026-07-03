// @MX:NOTE Step050 verifies explicit event delivery and unsubscription behavior.
import { describe, expect, it, vi } from "vitest";
import { EventBus } from "../src/core/EventBus.js";

describe("EventBus", () => {
	it("delivers detail payloads and removes listeners", async () => {
		const bus = new EventBus();
		await bus.init();
		const handler = vi.fn();

		const unsubscribe = bus.on("stage:completed", handler);
		bus.emit("stage:completed", { stageId: "open-record" });
		unsubscribe();
		bus.emit("stage:completed", { stageId: "wrapper-workshop" });

		expect(handler).toHaveBeenCalledTimes(1);
		expect(handler).toHaveBeenCalledWith({ stageId: "open-record" });
	});
});
