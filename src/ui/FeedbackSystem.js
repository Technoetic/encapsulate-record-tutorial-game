// @MX:NOTE Step037 renders code-free success and retry feedback for beginner learners.
export class FeedbackSystem {
	#root = null;

	async init(rootElement) {
		await Promise.resolve();
		this.#root = rootElement;
		return this;
	}

	showResult(result) {
		this.#render({
			tone: result.valid ? "success" : "retry",
			title: result.title,
			message: result.message,
		});
	}

	showHint(_hintId, message = "한 번에 하나의 길만 바꿔 보세요.") {
		const titles = {
			next: "다음 실험이 열렸어요",
			retry: "다시 실험해 보세요",
			undo: "움직임을 되돌렸어요",
		};

		this.#render({
			tone: "info",
			title: titles[_hintId] ?? "힌트를 살펴보세요",
			message,
		});
	}

	clear() {
		if (!this.#root) {
			return;
		}

		this.#root.innerHTML = "";
	}

	#render({ tone, title, message }) {
		if (!this.#root) {
			return;
		}

		this.#root.innerHTML = `
      <section class="feedback-card is-${tone}" aria-live="polite">
        <p class="eyebrow">${this.#getToneLabel(tone)}</p>
        <h2>${title}</h2>
        <p>${message}</p>
      </section>
    `;
	}

	#getToneLabel(tone) {
		if (tone === "success") return "안전한 움직임";
		if (tone === "retry") return "다시 시도";
		return "실험 안내";
	}
}
