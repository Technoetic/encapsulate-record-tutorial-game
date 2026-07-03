// @MX:NOTE Step084 keeps Playwright discovery scoped away from Vitest unit files.
import { defineConfig, devices } from "playwright/test";

export default defineConfig({
	testDir: "./tests/e2e",
	testMatch: "**/*.pw.js",
	fullyParallel: true,
	workers: process.env.CI ? 2 : 3,
	timeout: 30_000,
	use: {
		baseURL: "http://127.0.0.1:4173",
		trace: "retain-on-failure",
	},
	webServer: {
		command: "npm.cmd run serve:dist",
		reuseExistingServer: true,
		timeout: 30_000,
		url: "http://127.0.0.1:4173",
	},
	projects: [
		{
			name: "chromium",
			use: { ...devices["Desktop Chrome"] },
		},
	],
});
