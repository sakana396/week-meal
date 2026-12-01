import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { initialAppState, type BasketEntry } from "../src/core/basket";

const targetName = "画面外の検索確認用にんじん";
const sampleItems: BasketEntry[] = Array.from({ length: 100 }, (_, index) => ({
  id: `offscreen-${index}`,
  foodId: index === 49 ? "11123" : index === 50 ? "11129" : "06212",
  displayName:
    index === 49 || index === 50
      ? "豚肉"
      : index === 99
        ? targetName
        : `負荷試料${index}`,
  // 検索対象名が概算の案内文に重複しないよう、100 行目だけ重さで登録する。
  quantity:
    index === 99
      ? { kind: "weight", grams: 100, unit: "g" }
      : { kind: "count", count: 1 },
}));

/** 100 行の固定保存試料をホームに読み込む（DES-UI-54）。 */
async function loadSample(page: Page) {
  await page.goto("#/");
  await page.evaluate(
    (state) => localStorage.setItem("weekmeal:state", JSON.stringify(state)),
    {
      ...initialAppState,
      version: 4,
      shoppings: [
        {
          id: "offscreen-check",
          date: "2026-11-30",
          origin: "normal",
          items: sampleItems,
        },
      ],
    },
  );
  await page.reload();
  await expect(page.locator(".item-row")).toHaveCount(100);
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.evaluate(() => scrollTo(0, 0));
}

/** 検査版と実行環境を結果と一緒に保存する（DES-UI-54）。 */
function evidence(page: Page, browserVersion: string) {
  return {
    measuredAt: new Date().toISOString(),
    revision: execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf8",
    }).trim(),
    workingTreeDirty:
      execFileSync("git", ["status", "--porcelain", "--untracked-files=all"], {
        encoding: "utf8",
      }).trim().length > 0,
    platform: process.platform,
    architecture: process.arch,
    browser: browserVersion,
    viewport: page.viewportSize(),
    sample:
      "100 行、49・50 行目は同名の豚肉、100 行目は一意名かつ 100 g、他は 1 個",
  };
}

async function attachJson(testInfo: TestInfo, name: string, value: unknown) {
  const path = testInfo.outputPath(name);
  writeFileSync(path, JSON.stringify(value, null, 2), "utf8");
  await testInfo.attach(name, { path, contentType: "application/json" });
}

/** 停止位置と画面内で交差する行を測る（DES-UI-54）。 */
async function scrollState(page: Page) {
  return page.evaluate(() => ({
    scrollTop: document.scrollingElement?.scrollTop ?? 0,
    scrollHeight: document.scrollingElement?.scrollHeight ?? 0,
    visibleRows: Array.from(document.querySelectorAll<HTMLElement>(".item-row"))
      .filter((row) => {
        const rect = row.getBoundingClientRect();
        return rect.bottom > 0 && rect.top < innerHeight;
      })
      .map((row) => row.dataset.entryId),
    horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
  }));
}

test("TC-FR-UI-03-01 100 行を往復して停止位置と画面を記録する", async ({
  page,
  browser,
}, testInfo) => {
  await loadSample(page);
  const observations: object[] = [];
  const stops: Awaited<ReturnType<typeof scrollState>>[] = [];
  const report = { ...evidence(page, browser.version()), observations };
  try {
    for (const [index, rowIndex] of [0, 49, 99, 49, 0].entries()) {
      await page
        .locator(`[data-entry-id="offscreen-${rowIndex}"]`)
        .evaluate((row) => row.scrollIntoView({ block: "center" }));
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      const first = await scrollState(page);
      const screenshot = `scroll-${index}-${testInfo.project.name}.png`;
      const path = testInfo.outputPath(screenshot);
      await page.screenshot({ path });
      await testInfo.attach(screenshot, { path, contentType: "image/png" });
      const second = await scrollState(page);
      observations.push({ rowIndex, first, second, screenshot });
      expect(first.visibleRows.length).toBeGreaterThan(0);
      expect(first.visibleRows).toContain(`offscreen-${rowIndex}`);
      expect(first.horizontalOverflow).toBe(false);
      expect(second.horizontalOverflow).toBe(false);
      expect(second.visibleRows).toEqual(first.visibleRows);
      expect(second.scrollHeight).toBe(first.scrollHeight);
      expect(Math.abs(second.scrollTop - first.scrollTop)).toBeLessThanOrEqual(
        2,
      );
      if (stops.length > 0)
        expect(first.scrollHeight).toBe(stops[0].scrollHeight);
      if (index >= 3) {
        const outbound = stops[index === 3 ? 1 : 0];
        expect(first.scrollTop).toBe(outbound.scrollTop);
        expect(first.visibleRows).toEqual(outbound.visibleRows);
      }
      stops.push(first);
      const visibleButtons = page.locator(
        first.visibleRows
          .map((id) => `[data-entry-id="${id}"] button`)
          .join(","),
      );
      for (const button of await visibleButtons.all()) {
        const box = await button.boundingBox();
        if (
          box &&
          box.y < (page.viewportSize()?.height ?? 0) &&
          box.y + box.height > 0
        )
          expect(box.width >= 44 && box.height >= 44).toBe(true);
      }
    }
  } finally {
    await attachJson(testInfo, "scroll-it10.json", report);
  }
});

test("TC-FR-UI-03-02 画面外行の一意名を window.find で探す", async ({
  page,
  browser,
}, testInfo) => {
  await loadSample(page);
  const report: Record<string, unknown> = {
    ...evidence(page, browser.version()),
    targetName,
  };
  try {
    const result = await page.evaluate((name) => {
      const row = document.querySelector('[data-entry-id="offscreen-99"]');
      const before = row?.getBoundingClientRect().toJSON();
      const beforeSkipped =
        !!row &&
        !row.firstElementChild?.checkVisibility({
          contentVisibilityAuto: true,
        });
      const finder = (window as Window & { find?: (text: string) => boolean })
        .find;
      const selection =
        typeof window.getSelection === "function"
          ? window.getSelection()
          : null;
      if (!row) throw new Error("検索対象の 100 行目がない");
      if (typeof finder !== "function" || !selection)
        return { available: false, before, beforeSkipped };
      selection.removeAllRanges();
      const found = finder.call(window, name);
      const range = selection.rangeCount ? selection.getRangeAt(0) : null;
      const selectedRow =
        range?.startContainer.parentElement?.closest(".item-row");
      return {
        available: true,
        found,
        rangeCount: selection.rangeCount,
        selectedText: selection.toString(),
        selectedRowId: selectedRow?.getAttribute("data-entry-id") ?? null,
        inTarget:
          !!range &&
          row.contains(range.startContainer) &&
          row.contains(range.endContainer),
        before,
        beforeSkipped,
        after: row.getBoundingClientRect().toJSON(),
        scrollTop: document.scrollingElement?.scrollTop,
      };
    }, targetName);
    report.result = result;
    if (!result.available) {
      report.conclusion =
        "代替検査も未確認: window.find または getSelection を利用できない";
      test.skip(true, "window.find または getSelection を利用できない");
    }
    expect(result.found).toBe(true);
    expect(result.rangeCount).toBeGreaterThan(0);
    expect(result.beforeSkipped).toBe(true);
    expect(result.selectedText).toBe(targetName);
    expect(result.selectedRowId).toBe("offscreen-99");
    expect(result.inTarget).toBe(true);
    report.conclusion = "window.find の代替検査のみ確認";
  } finally {
    await attachJson(testInfo, "find-it10.json", report);
  }
});

test("TC-NFR-06-06 画面内外と同名行の情報・開閉・axe を調べる", async ({
  page,
  browser,
}, testInfo) => {
  await loadSample(page);
  const observations: object[] = [];
  const report = { ...evidence(page, browser.version()), observations };
  try {
    for (const [id, expectedName] of [
      ["offscreen-0", "負荷試料0"],
      ["offscreen-49", "ロース"],
      ["offscreen-50", "ばら"],
      ["offscreen-99", targetName],
    ] as const) {
      const row = page.locator(`[data-entry-id="${id}"]`);
      if (id === "offscreen-0" || id === "offscreen-50") {
        await row.scrollIntoViewIfNeeded();
        // content-visibility の描画の更新を待つ（CI で描画省略の判定が先に走ったため）。
        await page.evaluate(
          () =>
            new Promise<void>((resolve) =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => resolve()),
              ),
            ),
        );
        await expect
          .poll(() =>
            row.evaluate(
              (element) =>
                element.firstElementChild?.checkVisibility({
                  contentVisibilityAuto: true,
                }) ?? false,
            ),
          )
          .toBe(true);
      }
      const label = await row
        .locator("button.item-name")
        .getAttribute("aria-label");
      expect(label).toContain(expectedName);
      const name = label!.replace("の詳細を開く", "");
      if (id === "offscreen-49" || id === "offscreen-50")
        expect(name).toContain("豚肉");
      const toggle = row.getByRole("button", {
        name: `${name}の詳細を開く`,
        exact: true,
      });
      const before = {
        id,
        name,
        inViewport: await row.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return rect.bottom > 0 && rect.top < innerHeight;
        }),
        skipped: await row.evaluate(
          (element) =>
            !element.firstElementChild?.checkVisibility({
              contentVisibilityAuto: true,
            }),
        ),
        snapshot: await row.ariaSnapshot(),
        toggleCount: await toggle.count(),
        increaseCount: await row
          .getByRole("button", { name: `${name}を 0.5 増やす`, exact: true })
          .count(),
      };
      observations.push({ phase: "開く前", ...before });
      expect(before.snapshot).toContain(name);
      if (id === "offscreen-49" || id === "offscreen-99") {
        expect(before.inViewport).toBe(false);
        expect(before.skipped).toBe(true);
      } else {
        expect(before.inViewport).toBe(true);
        expect(before.skipped).toBe(false);
      }
      if (id === "offscreen-99") {
        expect(before.snapshot).toContain(`- button "${name}の詳細を開く"`);
        expect(before.snapshot).toContain(`- strong: ${name}`);
        expect(before.snapshot).toContain("- text: 100 g");
      }
      expect(before.toggleCount).toBe(1);
      expect(before.increaseCount).toBe(id === "offscreen-99" ? 0 : 1);
      await row.scrollIntoViewIfNeeded();
      await expect(row).toBeInViewport();
      const afterScroll = await row.ariaSnapshot();
      observations.push({ phase: "スクロール後", id, snapshot: afterScroll });
      expect(afterScroll).toBe(before.snapshot);
      await toggle.click();
      const close = row.getByRole("button", {
        name: `${name}の詳細を閉じる`,
        exact: true,
      });
      await expect(close).toHaveAttribute("aria-expanded", "true");
      await expect(
        row.getByRole("group", { name: `${name}の量の単位`, exact: true }),
      ).toHaveCount(1);
      await expect(
        row.getByRole("button", { name: `${name}を削除`, exact: true }),
      ).toHaveCount(1);
      const expanded = await row.ariaSnapshot();
      observations.push({ phase: "詳細を開いた後", id, snapshot: expanded });
      expect(expanded).toContain(`- button "${name}の詳細を閉じる" [expanded]`);
      expect(expanded).toContain(`${name}を削除`);
      if (id === "offscreen-99")
        expect(expanded).toContain(`- textbox "${name}の重さ": "100"`);
      const axe = await new AxeBuilder({ page }).analyze();
      const severe = axe.violations.filter(
        ({ impact }) => impact === "critical" || impact === "serious",
      );
      observations.push({ phase: "詳細を開いた後", id, severe });
      expect(severe).toEqual([]);
      await close.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "false");
      const collapsed = await row.ariaSnapshot();
      observations.push({ phase: "詳細を閉じた後", id, snapshot: collapsed });
      expect(collapsed).toBe(before.snapshot);
    }
    const axe = await new AxeBuilder({ page }).analyze();
    const severe = axe.violations.filter(
      ({ impact }) => impact === "critical" || impact === "serious",
    );
    observations.push({ phase: "閉じた状態", severe });
    expect(severe).toEqual([]);
  } finally {
    await attachJson(testInfo, "aria-it10.json", report);
  }
});
