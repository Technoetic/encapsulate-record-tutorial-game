// @MX:NOTE Step037 pure validator keeps lesson rules deterministic and testable.
export class MoveValidator {
	async init() {
		await Promise.resolve();
		return this;
	}

	validate(move, worldSnapshot, stageConfig) {
		const moveConfig = stageConfig.moves.find(
			(candidate) => candidate.id === move.id,
		);

		if (!moveConfig) {
			return {
				valid: false,
				reasonId: "unknown-move",
				hintId: "choose-visible-action",
				title: "다시 골라보세요",
				message: "지금 화면에 보이는 움직임 중 하나를 선택하세요.",
				animationCueId: "nudge",
			};
		}

		if (moveConfig.id !== stageConfig.expectedMoveId || !moveConfig.valid) {
			return {
				valid: false,
				reasonId: "unsafe-move",
				hintId: moveConfig.id,
				title: "아직 안전하지 않아요",
				message: moveConfig.hint ?? "이번 단계의 핵심 길을 먼저 찾아보세요.",
				animationCueId: "nudge",
				moveId: moveConfig.id,
				stageId: stageConfig.id,
				inspectedRoutes: worldSnapshot.routes.length,
			};
		}

		return {
			valid: true,
			reasonId: "safe-move",
			hintId: "stage-complete",
			title: "안전한 움직임입니다",
			message: moveConfig.message,
			badgeId: stageConfig.badge.id,
			badgeLabel: stageConfig.badge.label,
			animationCueId: "success",
			moveId: moveConfig.id,
			stageId: stageConfig.id,
			nextUnlockState: "next-stage",
		};
	}
}
