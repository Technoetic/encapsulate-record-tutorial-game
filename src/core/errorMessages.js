// @MX:NOTE Step066 normalizes unknown thrown values before app-level reporting.
export function getErrorMessage(
	error,
	fallback = "Unexpected application error.",
) {
	if (error instanceof Error && error.message) {
		return error.message;
	}

	return fallback;
}
