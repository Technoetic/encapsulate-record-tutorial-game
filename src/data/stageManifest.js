// @MX:NOTE Step037 deterministic manifest for the code-free Encapsulate Record tutorial game.
export const stageManifest = {
	schemaVersion: 1,
	title: "Encapsulate Record Lab",
	stages: [
		{
			id: "open-record",
			order: 1,
			title: "Open Record Floor",
			shortTitle: "Open",
			appCase: "프로필 화면",
			objective:
				"여러 화면이 함께 보는 프로필 정보를 안전하게 다룰 첫 움직임을 고르세요.",
			plainDefinition:
				"레코드는 앱이 한 묶음으로 들고 있는 정보 상자입니다. 열린 길이 많으면 아무 화면이나 그 상자를 흔들 수 있습니다.",
			badge: { id: "route-scout", label: "위험 길 발견" },
			nodes: [
				{ id: "settings", label: "설정 화면", role: "app", state: "source" },
				{
					id: "profile-record",
					label: "프로필 정보",
					role: "record",
					state: "exposed",
				},
				{
					id: "header",
					label: "상단 이름표",
					role: "consumer",
					state: "watching",
				},
				{
					id: "notice",
					label: "알림 미리보기",
					role: "consumer",
					state: "watching",
				},
			],
			routes: [
				{
					id: "settings-direct",
					from: "settings",
					to: "profile-record",
					label: "바로 고치는 길",
					state: "danger",
				},
				{
					id: "header-live",
					from: "profile-record",
					to: "header",
					label: "즉시 번지는 길",
					state: "warning",
				},
				{
					id: "notice-live",
					from: "profile-record",
					to: "notice",
					label: "함께 흔들리는 길",
					state: "warning",
				},
			],
			moves: [
				{
					id: "block-shared-direct-route",
					label: "공유 길 잠그기",
					description: "여러 화면이 같이 흔들리는 바로가기부터 닫습니다.",
					valid: true,
					effects: {
						routes: {
							"settings-direct": "blocked",
							"header-live": "quiet",
							"notice-live": "quiet",
						},
						nodes: { "profile-record": "marked" },
					},
					message:
						"좋아요. 먼저 아무나 들어오는 길을 닫아야 다음 경계를 만들 수 있습니다.",
				},
				{
					id: "rename-visible-label",
					label: "이름표만 바꾸기",
					description: "겉으로 보이는 이름표만 고쳐 봅니다.",
					valid: false,
					hint: "겉모습보다 여러 화면이 만지는 길을 먼저 보세요.",
				},
				{
					id: "add-more-panels",
					label: "화면 하나 더 연결",
					description: "프로필 정보를 보는 화면을 더 붙입니다.",
					valid: false,
					hint: "길이 늘어나면 흔들림도 늘어납니다. 먼저 열린 길을 줄여야 합니다.",
				},
			],
			expectedMoveId: "block-shared-direct-route",
		},
		{
			id: "wrapper-workshop",
			order: 2,
			title: "Wrapper Workshop",
			shortTitle: "Wrap",
			appCase: "결제 수단",
			objective:
				"느슨한 결제 정보를 보호 링 안에 넣고, 바깥 화면의 길을 한곳으로 모으세요.",
			plainDefinition:
				"감싸기는 정보 상자 주변에 보호 링을 두는 일입니다. 바깥 화면은 링을 통해서만 정보를 살핍니다.",
			badge: { id: "boundary-maker", label: "경계 만들기" },
			nodes: [
				{ id: "checkout", label: "결제 화면", role: "app", state: "source" },
				{
					id: "payment-record",
					label: "결제 정보",
					role: "record",
					state: "loose",
				},
				{ id: "wrapper", label: "보호 링", role: "boundary", state: "empty" },
				{
					id: "receipt",
					label: "영수증 화면",
					role: "consumer",
					state: "watching",
				},
			],
			routes: [
				{
					id: "checkout-direct",
					from: "checkout",
					to: "payment-record",
					label: "낡은 바로길",
					state: "stale",
				},
				{
					id: "wrapper-lane",
					from: "checkout",
					to: "wrapper",
					label: "보호 링 입구",
					state: "available",
				},
				{
					id: "receipt-direct",
					from: "payment-record",
					to: "receipt",
					label: "바깥 확인길",
					state: "stale",
				},
			],
			moves: [
				{
					id: "wrap-payment-record",
					label: "보호 링 씌우기",
					description: "결제 정보 주위를 감싸고 바깥 길을 링으로 모읍니다.",
					valid: true,
					effects: {
						routes: {
							"checkout-direct": "blocked",
							"wrapper-lane": "active",
							"receipt-direct": "quiet",
						},
						nodes: { wrapper: "active", "payment-record": "wrapped" },
					},
					message:
						"경계가 생겼습니다. 이제 바깥 화면은 느슨한 정보에 바로 닿지 않습니다.",
				},
				{
					id: "decorate-card",
					label: "카드 꾸미기",
					description: "결제 카드의 겉모양을 바꿉니다.",
					valid: false,
					hint: "겉모양보다 바깥에서 들어오는 길을 보호 링으로 모아야 합니다.",
				},
				{
					id: "hide-receipt",
					label: "영수증 숨기기",
					description: "영수증 화면을 잠시 가립니다.",
					valid: false,
					hint: "보는 화면을 숨겨도 느슨한 정보는 그대로 열려 있습니다.",
				},
			],
			expectedMoveId: "wrap-payment-record",
		},
		{
			id: "access-gates",
			order: 3,
			title: "Access Gate Routing",
			shortTitle: "Gates",
			appCase: "알림 설정",
			objective:
				"알림 정보를 보는 길과 바꾸는 길을 각각 맞는 게이트로 연결하세요.",
			plainDefinition:
				"게이트는 보호 링 안쪽으로 들어가는 정해진 문입니다. 보는 길과 바꾸는 길을 나누면 흔들림을 줄일 수 있습니다.",
			badge: { id: "gate-router", label: "게이트 연결" },
			nodes: [
				{
					id: "notification-panel",
					label: "알림 화면",
					role: "app",
					state: "source",
				},
				{
					id: "notification-record",
					label: "알림 정보",
					role: "record",
					state: "wrapped",
				},
				{
					id: "read-gate",
					label: "보기 게이트",
					role: "gate",
					state: "available",
				},
				{
					id: "change-gate",
					label: "바꾸기 게이트",
					role: "gate",
					state: "available",
				},
			],
			routes: [
				{
					id: "panel-direct",
					from: "notification-panel",
					to: "notification-record",
					label: "옛 바로길",
					state: "stale",
				},
				{
					id: "panel-read",
					from: "notification-panel",
					to: "read-gate",
					label: "보기 길",
					state: "available",
				},
				{
					id: "panel-change",
					from: "notification-panel",
					to: "change-gate",
					label: "바꾸기 길",
					state: "available",
				},
			],
			moves: [
				{
					id: "route-through-gates",
					label: "두 게이트로 나누기",
					description: "보기와 바꾸기를 각각 정해진 게이트로 보냅니다.",
					valid: true,
					effects: {
						routes: {
							"panel-direct": "blocked",
							"panel-read": "active",
							"panel-change": "active",
						},
						nodes: { "read-gate": "active", "change-gate": "active" },
					},
					message:
						"길이 나뉘었습니다. 이제 보기와 바꾸기가 같은 통로에서 뒤섞이지 않습니다.",
				},
				{
					id: "send-all-to-read",
					label: "모두 보기 게이트로",
					description: "모든 움직임을 보기 게이트로만 보냅니다.",
					valid: false,
					hint: "보는 길과 바꾸는 길은 역할이 다릅니다. 둘 다 제자리를 찾아야 합니다.",
				},
				{
					id: "keep-old-route",
					label: "옛 바로길 유지",
					description: "익숙한 길을 그대로 둡니다.",
					valid: false,
					hint: "낡은 바로길이 남아 있으면 보호 링을 건너뛸 수 있습니다.",
				},
			],
			expectedMoveId: "route-through-gates",
		},
		{
			id: "boundary-guard",
			order: 4,
			title: "Boundary Guard",
			shortTitle: "Guard",
			appCase: "배송 주소",
			objective:
				"깊은 주소 정보가 새어 나가지 않도록 안전한 사본과 지킴 변경을 고르세요.",
			plainDefinition:
				"깊은 정보는 안쪽 칸까지 이어진 묶음입니다. 그대로 내보내면 바깥에서 안쪽까지 흔들 수 있습니다.",
			badge: { id: "snapshot-keeper", label: "경계 지킴" },
			nodes: [
				{
					id: "address-panel",
					label: "배송 화면",
					role: "app",
					state: "source",
				},
				{
					id: "address-record",
					label: "주소 정보",
					role: "record",
					state: "nested",
				},
				{
					id: "snapshot",
					label: "안전 사본",
					role: "snapshot",
					state: "available",
				},
				{
					id: "guarded-change",
					label: "지킴 변경",
					role: "gate",
					state: "available",
				},
			],
			routes: [
				{
					id: "live-nested-wire",
					from: "address-record",
					to: "address-panel",
					label: "살아 있는 깊은 길",
					state: "danger",
				},
				{
					id: "snapshot-lane",
					from: "address-record",
					to: "snapshot",
					label: "살펴보는 사본",
					state: "available",
				},
				{
					id: "guarded-lane",
					from: "address-panel",
					to: "guarded-change",
					label: "규칙 있는 변경",
					state: "available",
				},
			],
			moves: [
				{
					id: "seal-nested-boundary",
					label: "사본과 지킴 변경 선택",
					description: "살펴보기는 사본으로, 바꾸기는 지킴 변경으로 보냅니다.",
					valid: true,
					effects: {
						routes: {
							"live-nested-wire": "blocked",
							"snapshot-lane": "active",
							"guarded-lane": "active",
						},
						nodes: { snapshot: "sealed", "guarded-change": "active" },
					},
					message:
						"깊은 길이 막혔습니다. 바깥 화면은 안전한 사본을 보고, 변경은 지킴 문을 통과합니다.",
				},
				{
					id: "share-live-nested-wire",
					label: "깊은 길 그대로 공유",
					description: "주소 안쪽 길을 바깥 화면에 그대로 내보냅니다.",
					valid: false,
					hint: "살아 있는 깊은 길은 바깥에서 안쪽까지 흔들 수 있습니다.",
				},
				{
					id: "copy-without-guard",
					label: "사본만 만들기",
					description: "살펴볼 사본만 만들고 바꾸는 길은 그대로 둡니다.",
					valid: false,
					hint: "살펴보기와 바꾸기 둘 다 지켜야 깊은 정보가 새지 않습니다.",
				},
			],
			expectedMoveId: "seal-nested-boundary",
		},
	],
};
