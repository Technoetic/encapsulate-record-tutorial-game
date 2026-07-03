// @MX:NOTE Step044 renders feedback, attempts, and mobile badge affordances as a panel component.
export class FeedbackPanelComponent {
	async init() {
		await Promise.resolve();
		return this;
	}

	render({ activeStage, world, badges }) {
		return `
      <aside class="feedback-panel">
        <div id="feedback-root">
          ${this.#renderFeedbackFallback(activeStage, world)}
        </div>
        <div class="attempt-box">
          <span>시도</span>
          <strong>${activeStage.attempts}</strong>
        </div>
        <div class="mobile-badge-row" aria-label="모바일 배지 행">
          <p class="eyebrow">얻은 배지</p>
          <div>${badges || '<span class="badge is-muted">배지 없음</span>'}</div>
        </div>
      </aside>
    `;
	}

	#renderFeedbackFallback(activeStage, world) {
		const hasCompletedMove = Boolean(world.completedMoveId);
		return `
      <section class="feedback-card is-info" aria-live="polite">
        <p class="eyebrow">실험 안내</p>
        <h2>${hasCompletedMove ? "다음 실험을 열 수 있어요" : "첫 움직임을 골라보세요"}</h2>
        <p>${hasCompletedMove ? "아래의 다음 버튼으로 이어서 진행하세요." : activeStage.objective}</p>
      </section>
      <section class="feedback-card is-quiet">
        <p class="eyebrow">짧은 힌트</p>
        <p>붉거나 낡아 보이는 길을 먼저 살피고, 안전한 경계로 모으세요.</p>
      </section>
      <section class="feedback-card is-quiet">
        <p class="eyebrow">해금 상태</p>
        <p>${hasCompletedMove ? "다음 스테이지가 준비되었습니다." : "안전한 움직임을 완료하면 다음 문이 열립니다."}</p>
      </section>
    `;
	}
}
