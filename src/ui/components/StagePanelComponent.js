// @MX:NOTE Step044 renders stage context as a reusable side-rail component.
export class StagePanelComponent {
	async init() {
		await Promise.resolve();
		return this;
	}

	render({ activeStage, stages, primaryMove }) {
		return `
      <aside class="stage-panel">
        <p class="eyebrow">앱 사례</p>
        <h2>${activeStage.appCase}</h2>
        <p class="stage-objective">${activeStage.objective}</p>
        <p class="definition">${activeStage.plainDefinition}</p>
        <div class="rail-section rail-stage-section">
          <p class="eyebrow">스테이지 목록</p>
          <ol class="rail-stage-list">
            ${stages.map((stage) => this.#renderRailStage(stage)).join("")}
          </ol>
        </div>
        <div class="rail-section rail-move-section">
          <p class="eyebrow">이번 한 움직임</p>
          <strong>${primaryMove.label}</strong>
          <p>${primaryMove.description}</p>
        </div>
      </aside>
    `;
	}

	#renderRailStage(stage) {
		return `
      <li class="rail-stage is-${stage.status}">
        <span>${stage.order}</span>
        <strong>${stage.title}</strong>
      </li>
    `;
	}
}
