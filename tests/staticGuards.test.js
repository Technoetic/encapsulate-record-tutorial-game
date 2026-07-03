// @MX:NOTE Step050 guards HTML/CSS entry contracts and token-only styling rules.
import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

async function read(path) {
	return readFile(new URL(`../${path}`, import.meta.url), "utf8");
}

describe("static HTML and CSS guards", () => {
	it("keeps src/index.html free of inline style and script bodies", async () => {
		const html = await read("src/index.html");

		expect(html).toContain('href="css/main.css"');
		expect(html).toContain('type="module"');
		expect(html).not.toMatch(/<style[\s>]/i);
		expect(html).not.toMatch(/<script(?![^>]*src=)[^>]*>/i);
	});

	it("keeps CSS entry imports in deterministic order", async () => {
		const rootEntry = await read("src/main.css");
		const cssEntry = await read("src/css/main.css");

		expect(rootEntry).toContain('@import url("./css/main.css");');
		expect(cssEntry).toMatch(
			/@import url\("\.\/tokens\.css"\);\s+@import url\("\.\/layout\.css"\);\s+@import url\("\.\/components\.css"\);\s+@import url\("\.\/states\.css"\);\s+@import url\("\.\/awwwards-applied\.css"\);/,
		);
	});

	it("keeps wrapper CSS files pointed at src/styles as the source of truth", async () => {
		await expect(read("src/css/tokens.css")).resolves.toContain(
			'@import url("../styles/tokens.css");',
		);
		await expect(read("src/css/layout.css")).resolves.toContain(
			'@import url("../styles/layout.css");',
		);
		await expect(read("src/css/components.css")).resolves.toContain(
			'@import url("../styles/components.css");',
		);
		await expect(read("src/css/states.css")).resolves.toContain(
			'@import url("../styles/states.css");',
		);
	});

	it("keeps hard-coded hex colors isolated to token definitions", async () => {
		const tokenCss = await read("src/styles/tokens.css");
		const nonTokenCss = await Promise.all([
			read("src/styles/layout.css"),
			read("src/styles/components.css"),
			read("src/styles/states.css"),
			read("src/css/awwwards-applied.css"),
		]);

		expect(tokenCss).toMatch(/--color-accent:\s*#[0-9a-f]{6};/i);
		for (const css of nonTokenCss) {
			expect(css).not.toMatch(/#[0-9a-f]{3,8}/i);
		}
	});

	it("keeps the Awwwards override scoped to desktop without faux top chrome", async () => {
		const css = await read("src/css/awwwards-applied.css");

		expect(css).toContain("@media (width > 1024px)");
		expect(css).toContain("PROFILE SCREEN");
		expect(css).not.toMatch(/SOTD\s+8\.04/);
		expect(css).not.toContain("Search by Inspiration");
	});
});
