// @MX:NOTE Step050 covers code-free feedback rendering states.
import { describe, expect, it } from "vitest";
import { FeedbackSystem } from "../src/ui/FeedbackSystem.js";

describe("FeedbackSystem", () => {
	it("renders success and retry feedback tones", async () => {
		const root = { innerHTML: "" };
		const feedback = await new FeedbackSystem().init(root);

		feedback.showResult({
			valid: true,
			title: "안전한 움직임입니다",
			message: "다음 경계를 만들 수 있습니다.",
		});
		expect(root.innerHTML).toContain("is-success");
		expect(root.innerHTML).toContain("안전한 움직임");

		feedback.showResult({
			valid: false,
			title: "아직 안전하지 않아요",
			message: "다시 살펴보세요.",
		});
		expect(root.innerHTML).toContain("is-retry");
		expect(root.innerHTML).toContain("다시 시도");
	});

	it("renders hints and clears the root", async () => {
		const root = { innerHTML: "" };
		const feedback = await new FeedbackSystem().init(root);

		feedback.showHint("undo", "방금 움직임만 되돌렸습니다.");
		expect(root.innerHTML).toContain("움직임을 되돌렸어요");

		feedback.clear();
		expect(root.innerHTML).toBe("");
	});
});
