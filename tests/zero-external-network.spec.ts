import { test, expect } from "@playwright/test";

// Bible Vol.09 §1.2 - Zero-External-Network E2E Gate
// Fails immediately if ANY HTTP/HTTPS request leaves localhost / 127.0.0.1.

const ROUTES = [
  "/",
  "/library",
  "/lexicon",
  "/constellation",
  "/labs",
  "/thinkers",
  "/vault",
];

function isLocalUrl(urlStr: string): boolean {
  if (urlStr.startsWith("data:") || urlStr.startsWith("blob:") || urlStr.startsWith("about:")) {
    return true;
  }
  try {
    const u = new URL(urlStr);
    return (
      u.hostname === "localhost" ||
      u.hostname === "127.0.0.1" ||
      u.hostname === "[::1]"
    );
  } catch {
    return false;
  }
}

test.describe("Bible Vol.09 - Zero-External-Network Sovereign Gate", () => {
  for (const route of ROUTES) {
    test(`route ${route} makes 0 external network requests`, async ({ page }) => {
      const externalRequests: string[] = [];
      page.on("request", (req) => {
        if (!isLocalUrl(req.url())) {
          externalRequests.push(`${req.method()} ${req.url()}`);
        }
      });

      const res = await page.goto(route, { waitUntil: "networkidle" });
      expect(res?.status(), route).toBeLessThan(400);
      expect(externalRequests, `External requests detected on ${route}`).toEqual([]);
    });
  }

  test("Lexicon 50 terms render and Paradigm Collision Drawer opens locally", async ({ page }) => {
    const externalRequests: string[] = [];
    page.on("request", (req) => {
      if (!isLocalUrl(req.url())) externalRequests.push(req.url());
    });

    await page.goto("/lexicon", { waitUntil: "networkidle" });
    await expect(page.getByText("พจนานุกรมศัพท์บัญญัติข้ามศาสตร์ (50 คำ)")).toBeVisible();

    const drawerBtn = page.getByRole("button", { name: /Paradigm Collision Drawer/ }).first();
    await drawerBtn.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByText("กฎเส้นแบ่งกระบวนทัศน์ (Boundary Rule)")).toBeVisible();
    expect(externalRequests).toEqual([]);
  });
});
