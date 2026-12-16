import { expect, test } from "@playwright/test";

// Bible Vol.09 §1.2 - Playwright Zero-External-Network E2E Gate
// ตรวจว่าไม่มี request ออกนอก localhost + เล่นฟีเจอร์หลักได้จริงทุกหน้า

const ROUTES = ["/", "/labs", "/lexicon", "/schools", "/concepts/ego"];

test.describe("Zero-external-network gate", () => {
  for (const route of ROUTES) {
    test(`no external requests on ${route}`, async ({ page }) => {
      const external: string[] = [];
      page.on("request", (req) => {
        const url = new URL(req.url());
        if (url.hostname !== "127.0.0.1" && url.hostname !== "localhost") {
          external.push(url.href);
        }
      });
      await page.goto(route, { waitUntil: "networkidle", timeout: 30_000 }).catch(() => {});
      await page.waitForTimeout(700);
      expect(external, `external requests on ${route}: ${external.join(", ")}`).toEqual([]);
    });
  }
});

test.describe("Mobile tab bar", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("bottom tab bar navigates to labs", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "นำทางหลัก" });
    await expect(nav).toBeVisible();
    await nav.getByRole("link", { name: /ทดลอง/ }).click();
    await expect(page).toHaveURL(/\/labs$/);
    await expect(page.getByRole("heading", { name: /ห้องทดลองจิตใจ/ })).toBeVisible();
  });
});

test.describe("Labs playable flows", () => {
  test("prediction lock: pick, reveal, explanation appears", async ({ page }) => {
    await page.goto("/labs");
    await page.getByRole("radio").first().click();
    await page.getByRole("button", { name: "ปลดล็อกเฉลย" }).click();
    await expect(page.getByText(/ทายถูก|ทายพลาด/)).toBeVisible();
  });

  test("lexicon page shows canonical lexicon with search", async ({ page }) => {
    await page.goto("/lexicon");
    await expect(page.getByRole("heading", { name: /พจนานุกรมศัพท์บัญญัติข้ามศาสตร์/ })).toBeVisible();
    await expect(page.getByPlaceholder(/ค้นหาศัพท์บัญญัติ/)).toBeVisible();
  });

  test("schools index renders school cards", async ({ page }) => {
    await page.goto("/schools");
    await expect(page.getByRole("heading", { name: "สำนักคิด" })).toBeVisible();
  });
});

test.describe("Study mode", () => {
  test("enabling Study Mode highlights references", async ({ page }) => {
    await page.goto("/concepts/ego");
    await page.getByRole("button", { name: "แสดงแถบเครื่องมือการอ่าน" }).click();
    await page.getByRole("button", { name: /Aa ตั้งค่า/ }).click();
    await page.getByLabel(/Study Mode/).check();
    const refs = page.locator("#reading-references");
    await expect(refs).toBeVisible();
    const outline = await refs.evaluate((el) => getComputedStyle(el).outlineStyle);
    expect(outline).not.toBe("none");
  });
});
