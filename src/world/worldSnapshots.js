// @MX:NOTE Step037 snapshot helpers prevent live route state from leaking into renderers.
export function cloneSnapshot(value) {
	return structuredClone(value);
}

export function createInitialWorld(stageConfig) {
	return {
		stageId: stageConfig.id,
		nodes: cloneSnapshot(stageConfig.nodes),
		routes: cloneSnapshot(stageConfig.routes),
		selectedMoveId: null,
		completedMoveId: null,
	};
}

export function applyMoveEffects(worldState, moveConfig) {
	const nextState = cloneSnapshot(worldState);
	const routeEffects = moveConfig.effects?.routes ?? {};
	const nodeEffects = moveConfig.effects?.nodes ?? {};

	nextState.routes = nextState.routes.map((route) => ({
		...route,
		state: routeEffects[route.id] ?? route.state,
	}));

	nextState.nodes = nextState.nodes.map((node) => ({
		...node,
		state: nodeEffects[node.id] ?? node.state,
	}));

	nextState.selectedMoveId = moveConfig.id;
	nextState.completedMoveId = moveConfig.valid
		? moveConfig.id
		: nextState.completedMoveId;

	return nextState;
}
