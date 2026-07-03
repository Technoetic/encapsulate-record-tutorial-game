// @MX:NOTE Step094 locks key Route-Map Lab screens with Playwright visual snapshots.
import { expect, test } from "playwright/test";

const viewports = {
	desktop: { width: 1440, height: 1100 },
	mobile: { width: 390, height: 844 },
};

async function openCleanLab(page, viewport) {
	await page.setViewportSize(viewport);
	await page.goto("/");
	await page.evaluate(() => localStorage.clear());
	await page.reload({ waitUntil: "networkidle" });
	await page.locator(".app-shell").waitFor();
	await page.evaluate(() => document.fonts?.ready ?? Promise.resolve());
}

async function chooseSafeFirstMove(page) {
	await page.getByRole("button", { name: /공유 길 잠그기/ }).click();
	await expect(page.getByText("위험 길 발견").first()).toBeVisible();
}

test("desktop initial visual regression", async ({ page }) => {
	await openCleanLab(page, viewports.desktop);
	await expect(page).toHaveScreenshot("desktop-initial.png", {
		animations: "disabled",
		fullPage: true,
		maxDiffPixelRatio: 0.01,
		threshold: 0.2,
	});
});

test("desktop retry visual regression", async ({ page }) => {
	await openCleanLab(page, viewports.desktop);
	await page.getByRole("button", { name: /이름표만 바꾸기/ }).click();
	await expect(page.getByText("아직 안전하지 않아요")).toBeVisible();
	await expect(page).toHaveScreenshot("desktop-retry.png", {
		animations: "disabled",
		fullPage: true,
		maxDiffPixelRatio: 0.01,
		threshold: 0.2,
	});
});

test("desktop success visual regression", async ({ page }) => {
	await openCleanLab(page, viewports.desktop);
	await chooseSafeFirstMove(page);
	await expect(page).toHaveScreenshot("desktop-success.png", {
		animations: "disabled",
		fullPage: true,
		maxDiffPixelRatio: 0.01,
		threshold: 0.2,
	});
});

test("mobile initial visual regression", async ({ page }) => {
	await openCleanLab(page, viewports.mobile);
	await expect(page).toHaveScreenshot("mobile-initial.png", {
		animations: "disabled",
		fullPage: true,
		maxDiffPixelRatio: 0.01,
		threshold: 0.2,
	});
});

test("mobile stage two visual regression", async ({ page }) => {
	await openCleanLab(page, viewports.mobile);
	await chooseSafeFirstMove(page);
	await page.getByRole("button", { name: "다음" }).click();
	await expect(page.getByText("결제 수단")).toBeVisible();
	await expect(page).toHaveScreenshot("mobile-stage-two.png", {
		animations: "disabled",
		fullPage: true,
		maxDiffPixelRatio: 0.01,
		threshold: 0.2,
	});
});
