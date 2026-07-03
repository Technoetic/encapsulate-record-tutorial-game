// @MX:NOTE Step037 scopes Vitest to app-owned tests and excludes archived references.
import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["tests/**/*.test.js"],
		exclude: ["node_modules/**", "dist/**", "step_archive/**"],
		globals: false,
	},
});
