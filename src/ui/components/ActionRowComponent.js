// @MX:NOTE Step044 renders reusable undo, retry, and continue controls.
export class ActionRowComponent {
	async init() {
		await Promise.resolve();
		return this;
	}

	render({ completedMoveId }) {
		return `
      <footer class="action-row">
        <button type="button" class="icon-button" data-action="undo" aria-label="방금 움직임 되돌리기">↶</button>
        <button type="button" class="text-button" data-action="retry">다시 하기</button>
        <button type="button" class="text-button is-primary" data-action="continue" ${completedMoveId ? "" : "disabled"}>다음</button>
      </footer>
    `;
	}
}
