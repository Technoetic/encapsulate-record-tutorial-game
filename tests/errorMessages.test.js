// @MX:NOTE Step066 verifies unknown thrown values become stable diagnostics.
import { describe, expect, it } from "vitest";
import { getErrorMessage } from "../src/core/errorMessages.js";

describe("getErrorMessage", () => {
	it("returns an Error message when one exists", () => {
		expect(getErrorMessage(new Error("boom"))).toBe("boom");
	});

	it("falls back for non-Error thrown values and empty messages", () => {
		expect(getErrorMessage("boom", "fallback")).toBe("fallback");
		expect(getErrorMessage(new Error(""), "fallback")).toBe("fallback");
	});
});
