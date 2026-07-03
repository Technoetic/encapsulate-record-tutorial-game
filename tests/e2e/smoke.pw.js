// @MX:NOTE Step084 verifies the built tutorial shell is discoverable by Playwright.
import { expect, test } from "playwright/test";

test("loads the tutorial shell", async ({ page }) => {
	await page.goto("/");
	await expect(page.getByText("Encapsulate Record Lab")).toBeVisible();
	await expect(page.getByText("프로필 화면")).toBeVisible();
});

test("keeps retry feedback safe for a wrong first move", async ({ page }) => {
	await page.goto("/");
	await page.getByRole("button", { name: /이름표만 바꾸기/ }).click();

	await expect(
		page.getByText("겉모습보다 여러 화면이 만지는 길을 먼저 보세요."),
	).toBeVisible();
	await expect(page.getByRole("button", { name: "다음" })).toBeDisabled();
});

test("unlocks the wrapper stage after the safe first move", async ({
	page,
}) => {
	await page.goto("/");
	await page.getByRole("button", { name: /공유 길 잠그기/ }).click();

	await expect(
		page.getByText(
			"좋아요. 먼저 아무나 들어오는 길을 닫아야 다음 경계를 만들 수 있습니다.",
		),
	).toBeVisible();
	await expect(page.getByText("위험 길 발견").first()).toBeVisible();

	await page.getByRole("button", { name: "다음" }).click();
	await expect(page.getByText("결제 수단")).toBeVisible();
	await expect(
		page.getByRole("button", { name: /보호 링 씌우기/ }),
	).toBeVisible();
});
