// @MX:NOTE Step044 renders the reusable app header shell for progress and badges.
export class HeaderComponent {
	async init() {
		await Promise.resolve();
		return this;
	}

	render({ title, stages, badges }) {
		return `
      <header class="app-header">
        <div>
          <p class="eyebrow">인터랙티브 튜토리얼 게임</p>
          <h1>${title}</h1>
        </div>
        <ol class="progress-rail" aria-label="스테이지 진행">
          ${stages.map((stage) => this.#renderStageTab(stage)).join("")}
        </ol>
        <div class="badge-strip" aria-label="얻은 배지">${badges || '<span class="badge is-muted">배지 없음</span>'}</div>
      </header>
    `;
	}

	#renderStageTab(stage) {
		return `
      <li>
        <button type="button" class="stage-tab is-${stage.status}" data-stage-id="${stage.id}" ${stage.status === "locked" ? "disabled" : ""}>
          <span>${stage.order}</span>
          <strong>${stage.shortTitle}</strong>
        </button>
      </li>
    `;
	}
}
