// @MX:NOTE Step044 renders route-map lanes, state legend, and move choices as one board component.
export class RouteBoardComponent {
	async init() {
		await Promise.resolve();
		return this;
	}

	render({ activeStage, world }) {
		return `
      <section class="route-board" aria-label="${activeStage.title} route board">
        <div class="route-map" aria-label="시각 경로 지도">
          ${world.routes.map((route) => this.#renderMapLane(route, world.nodes)).join("")}
        </div>
        ${this.#renderStateLegend()}
        <div class="move-bank" aria-label="움직임 하나 고르기">
          ${activeStage.moves.map((move) => this.#renderMove(move, world.selectedMoveId)).join("")}
        </div>
      </section>
    `;
	}

	#renderNode(node, extraClass = "") {
		return `
      <div class="node node-${node.role} is-${node.state}${extraClass}">
        <span class="node-icon" aria-hidden="true">${this.#getNodeIcon(node.role)}</span>
        <span class="node-role">${this.#getRoleLabel(node.role)}</span>
        <strong>${node.label}</strong>
      </div>
    `;
	}

	#renderMapLane(route, nodes) {
		const fromNode = nodes.find((node) => node.id === route.from) ?? {
			label: route.from,
			role: "app",
			state: "source",
		};
		const toNode = nodes.find((node) => node.id === route.to) ?? {
			label: route.to,
			role: "record",
			state: "exposed",
		};

		return `
      <div class="map-lane is-${route.state}">
        ${this.#renderNode(fromNode, " is-map-node")}
        <div class="lane-connector">
          <span class="route-stroke" aria-hidden="true"></span>
          <strong>${route.label}</strong>
        </div>
        ${this.#renderNode(toNode, " is-map-node")}
        <span class="route-state">${this.#getRouteStateLabel(route.state)}</span>
      </div>
    `;
	}

	#renderMove(move, selectedMoveId) {
		const selectedClass = selectedMoveId === move.id ? " is-selected" : "";

		return `
      <button type="button" class="move-card${selectedClass}" data-move-id="${move.id}">
        <strong>${move.label}</strong>
        <span>${move.description}</span>
      </button>
    `;
	}

	#renderStateLegend() {
		const states = [
			["danger", "열린 위험"],
			["warning", "번짐 주의"],
			["blocked", "잠긴 길"],
			["active", "안전 연결"],
		];

		return `
      <div class="state-legend" aria-label="경로 상태 보기">
        ${states.map(([state, label]) => this.#renderStateChip(state, label)).join("")}
      </div>
    `;
	}

	#renderStateChip(state, label) {
		return `
      <span class="state-chip is-${state}">
        <span class="state-chip-line" aria-hidden="true"></span>
        <strong>${label}</strong>
      </span>
    `;
	}

	#getNodeIcon(role) {
		const icons = {
			app: "◧",
			record: "▤",
			consumer: "◨",
			boundary: "◎",
			gate: "◇",
			snapshot: "◫",
		};

		return icons[role] ?? "□";
	}

	#getRoleLabel(role) {
		const labels = {
			app: "화면",
			record: "정보 상자",
			consumer: "함께 보는 곳",
			boundary: "경계",
			gate: "게이트",
			snapshot: "사본",
		};

		return labels[role] ?? "요소";
	}

	#getRouteStateLabel(state) {
		const labels = {
			danger: "열린 위험",
			warning: "번짐 주의",
			stale: "낡은 길",
			blocked: "막힌 길",
			active: "안전 연결",
			available: "대기",
			quiet: "잠잠함",
		};

		return labels[state] ?? "상태";
	}
}
