import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { initialAppState } from "../src/core/basket";
import { itemRow, registerFood } from "./helpers";

/** 確認済みの食材を保存値から読む（DES-RCP-05）。 */
async function savedItems(page: Page, shoppingId?: string) {
  return page.evaluate((id) => {
    const saved = JSON.parse(localStorage.getItem("weekmeal:state") ?? "{}");
    const shopping = id
      ? saved.shoppings?.find((entry: { id: string }) => entry.id === id)
      : saved.shoppings?.[0];
    return shopping?.items ?? [];
  }, shoppingId);
}

async function paste(page: Page, value: string) {
  await page.getByLabel("レシートの食材のテキスト").fill(value);
  await page.getByRole("button", { name: "読み取る" }).click();
}

test("TC-FR-RCP-04-03 言い換えた行の元表記を確認して登録する", async ({
  page,
}) => {
  await page.goto("#/receipt");
  await paste(page, "生椎茸,1\nプチトマト,1\nﾄﾘﾑﾈ,1");
  const rows = page.locator(".receipt-review-row");
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText("レシートの表記: 生椎茸");
  await expect(rows.nth(1)).toContainText("レシートの表記: プチトマト");
  await expect(
    page.getByRole("heading", { name: "登録しない物 1 件" }),
  ).toBeVisible();
  await expect(page.getByText("ﾄﾘﾑﾈ,1", { exact: true })).toBeVisible();
  const axe = await new AxeBuilder({ page }).analyze();
  expect(
    axe.violations.filter(
      ({ impact }) => impact === "critical" || impact === "serious",
    ),
  ).toEqual([]);
  await page.getByRole("button", { name: "2 件を登録" }).click();
  await expect(itemRow(page, "しいたけ")).toHaveCount(1);
  await expect(itemRow(page, "ミニトマト")).toHaveCount(1);
});

test("TC-FR-RCP-04-07 拡充した言い換えと未採用候補を画面で区別する", async ({
  page,
}) => {
  await page.goto("#/receipt");
  await paste(page, "カボチャ,1\nダイコン,1\nトリムネ,1");
  const rows = page.locator(".receipt-review-row");
  await expect(rows).toHaveCount(2);
  await expect(rows.nth(0)).toContainText("レシートの表記: カボチャ");
  await expect(rows.nth(1)).toContainText("レシートの表記: ダイコン");
  await expect(page.getByText("トリムネ,1", { exact: true })).toBeVisible();
});

test("TC-FR-RCP-04-09 3 つの言い換えを元表記とともに確認して登録する", async ({
  page,
}) => {
  await page.goto("#/receipt");
  await paste(page, "エノキ,1\nホタテ,1\nゴーヤ,1");
  const rows = page.locator(".receipt-review-row");
  await expect(rows).toHaveCount(3);
  for (const [index, alias] of ["エノキ", "ホタテ", "ゴーヤ"].entries()) {
    await expect(rows.nth(index)).toContainText(`レシートの表記: ${alias}`);
  }
  await page.getByRole("button", { name: "3 件を登録" }).click();
  for (const name of ["えのきたけ", "ほたてがい", "にがうり"]) {
    await expect(itemRow(page, name)).toHaveCount(1);
  }
});

test("TC-FR-ING-06-23 分けた食材にパック単位の目安を示す", async ({ page }) => {
  await page.goto("#/register");
  await registerFood(page, "ミニトマト");
  await registerFood(page, "かいわれだいこん");
  await page.goto("#/");
  await itemRow(page, "ミニトマト")
    .getByRole("button", { name: "ミニトマトの詳細を開く" })
    .click();
  await itemRow(page, "かいわれだいこん")
    .getByRole("button", { name: "かいわれだいこんの詳細を開く" })
    .click();
  await expect(itemRow(page, "ミニトマト")).toContainText("1 パック ≒ 200 g");
  await expect(itemRow(page, "かいわれだいこん")).toContainText(
    "1 パック ≒ 50 g",
  );
});

test("TC-FR-RCP-01-03 登録画面からコピー・確認・一括登録し、外部へ送らない", async ({
  page,
  baseURL,
}) => {
  const origin = new URL(baseURL ?? "").origin;
  const transfers: string[] = [];
  page.on("request", (request) => {
    if (
      ["fetch", "xhr"].includes(request.resourceType()) ||
      new URL(request.url()).origin !== origin
    )
      transfers.push(request.url());
  });
  await page.goto("#/register");
  await page.getByRole("button", { name: "レシートから登録" }).click();
  await expect(page).toHaveURL(/#\/receipt$/);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "指示文をコピー" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "食材名,量",
  );
  await paste(page, "にんじん,2\n鶏卵,1\n未知の菓子,1");
  await expect(
    page.getByRole("heading", { name: "3. 登録内容を確認" }),
  ).toBeFocused();
  await expect(
    page.getByRole("heading", { name: "登録しない物 1 件" }),
  ).toBeVisible();
  await expect(page.getByText("未知の菓子,1", { exact: true })).toBeVisible();
  const rows = page.locator(".receipt-review-row");
  await rows.first().getByRole("textbox", { name: "量" }).fill("3");
  await rows.nth(1).getByRole("checkbox").uncheck();
  await page.getByRole("button", { name: "1 件を登録" }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(
    page.getByRole("status").filter({
      hasText: "レシートから 1 件を登録しました（登録しない物 1 件）",
    }),
  ).toBeVisible();
  await expect(
    itemRow(page, "にんじん").getByRole("group", { name: "にんじんの個数" }),
  ).toContainText("3");
  await expect(itemRow(page, "鶏卵")).toHaveCount(0);
  await expect.poll(() => savedItems(page)).toHaveLength(1);
  expect(transfers).toEqual([]);
});

test("TC-FR-RCP-01-04 買い物がないとき今日の買い物を作る", async ({ page }) => {
  await page.goto("#/receipt");
  await paste(page, "にんじん,1");
  await page.getByRole("button", { name: "1 件を登録" }).click();
  await expect(page).toHaveURL(/#\/$/);
  await expect(itemRow(page, "にんじん")).toHaveCount(1);
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          JSON.parse(localStorage.getItem("weekmeal:state") ?? "{}").shoppings
            ?.length,
      ),
    )
    .toBe(1);
  const today = await page.evaluate(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  });
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("weekmeal:state") ?? "{}").shoppings[0]
          .date,
    ),
  ).toBe(today);
});

test("TC-FR-RCP-01-05 食材名を選び直し、一覧にない名前を拒む", async ({
  page,
}) => {
  await page.goto("#/receipt");
  await paste(page, "にんじん,1");
  const name = page
    .locator(".receipt-review-row")
    .getByRole("combobox", { name: "食材名" });
  await name.fill("存在しない食材");
  await expect(page.getByRole("button", { name: "1 件を登録" })).toBeDisabled();
  await name.fill("キャベツ");
  const quantity = page
    .locator(".receipt-review-row")
    .getByRole("textbox", { name: "量" });
  await quantity.fill("0");
  await expect(page.getByRole("button", { name: "1 件を登録" })).toBeDisabled();
  await expect(page.getByRole("alert")).toContainText("0.5 刻み");
  await expect(
    page
      .locator(".receipt-review-row")
      .getByRole("button", { name: "g", exact: true }),
  ).toBeDisabled();
  await quantity.fill("1");
  await page.getByRole("button", { name: "1 件を登録" }).click();
  await expect(itemRow(page, "キャベツ")).toHaveCount(1);
});

test("TC-FR-RCP-02-02 クリップボードがないとき指示文を選んで示す", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    });
  });
  await page.goto("#/receipt");
  await page.getByRole("button", { name: "指示文をコピー" }).click();
  const fallback = page.getByRole("textbox", { name: "コピー用の指示文" });
  await expect(fallback).toBeVisible();
  await expect(fallback).toHaveJSProperty("readOnly", true);
  await expect(page.getByRole("status")).toContainText("長押ししてコピー");
  expect(
    await fallback.evaluate(
      (element) =>
        element instanceof HTMLTextAreaElement &&
        element.selectionStart === 0 &&
        element.selectionEnd === element.value.length,
    ),
  ).toBe(true);
});

test("TC-FR-RCP-01-03 前の買い物から開くとその買い物へ登録する", async ({
  page,
}) => {
  await page.goto("#/");
  await page.evaluate(
    (state) =>
      localStorage.setItem(
        "weekmeal:state",
        JSON.stringify({ version: 4, ...state }),
      ),
    {
      ...initialAppState,
      shoppings: [
        { id: "old", date: "2026-10-01", origin: "normal", items: [] },
        { id: "new", date: "2026-10-02", origin: "normal", items: [] },
      ],
    },
  );
  await page.reload();
  await page.goto("#/register?shopping=old");
  await page.getByRole("button", { name: "レシートから登録" }).click();
  await expect(page).toHaveURL(/#\/receipt\?shopping=old$/);
  await paste(page, "にんじん,1");
  await page.getByRole("button", { name: "1 件を登録" }).click();
  await expect(page).toHaveURL(/#\/history\/old$/);
  await expect(itemRow(page, "にんじん")).toHaveCount(1);
  await expect(
    page.getByRole("status").filter({
      hasText: "レシートから 1 件を登録しました",
    }),
  ).toBeVisible();
  await expect.poll(() => savedItems(page, "old")).toHaveLength(1);
  await expect.poll(() => savedItems(page, "new")).toHaveLength(0);
});

test("TC-FR-RCP-01-06 確認の一覧で単位を変えると量に焦点が移る", async ({
  page,
}) => {
  await page.goto("#/receipt");
  await paste(page, "にんじん,2");
  const row = page.locator(".receipt-review-row");
  await row.getByRole("button", { name: "g", exact: true }).click();
  const amount = row.getByRole("textbox", { name: "量" });
  await expect(amount).toBeFocused();
  await expect(amount).toHaveValue("300");
});

test("TC-FR-RCP-01-07 量の確認が必要な行には案内を示す", async ({ page }) => {
  await page.goto("#/receipt");
  await paste(page, "にんじん");
  const row = page.locator(".receipt-review-row");
  await expect(row.getByText("量を確かめてください")).toBeVisible();
  await expect(
    row.getByRole("textbox", { name: "量" }),
  ).toHaveAccessibleDescription("量を確かめてください");
});

test("TC-FR-RCP-01-08 全行が上限で止まっても理由を知らせる", async ({
  page,
}) => {
  await page.goto("#/");
  await page.evaluate(
    (state) =>
      localStorage.setItem(
        "weekmeal:state",
        JSON.stringify({ version: 4, ...state }),
      ),
    {
      ...initialAppState,
      shoppings: [
        {
          id: "full",
          date: "2026-11-03",
          origin: "normal",
          items: [
            {
              id: "carrot",
              foodId: "06212",
              displayName: "にんじん",
              quantity: { kind: "count", count: 999 },
            },
          ],
        },
      ],
    },
  );
  await page.reload();
  await page.goto("#/receipt?shopping=full");
  await paste(page, "にんじん,1");
  await page.getByRole("button", { name: "1 件を登録" }).click();
  await expect(
    page.getByRole("status").filter({
      hasText: "レシートから 0 件を登録しました（上限で止めた 1 件）",
    }),
  ).toBeVisible();
});

test("TC-FR-RCP-05-03 複数組の確認と登録", async ({ page }) => {
  await page.goto("#/receipt");
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "指示文をコピー" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "必ず食材 1 品ごとに改行",
  );
  await paste(page, "にんじん,1 鶏卵,2 未知,1 洗剤,1\nにんじん,1");
  await expect(
    page.getByRole("checkbox", { name: "1 行目の 1 品目を登録する" }),
  ).toBeVisible();
  await expect(
    page.getByRole("checkbox", { name: "1 行目の 2 品目を登録する" }),
  ).toBeVisible();
  await expect(
    page.getByRole("group", { name: "1 行目の 2 品目の量の単位" }),
  ).toBeVisible();
  await expect(
    page.getByRole("checkbox", { name: "2 行目を登録する" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "登録しない物 2 件" }),
  ).toBeVisible();
  await expect(page.getByText("未知,1", { exact: true })).toBeVisible();
  await expect(page.getByText("洗剤,1", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "3 件を登録" }).click();
  await expect(itemRow(page, "にんじん")).toHaveCount(1);
  await expect(itemRow(page, "鶏卵")).toHaveCount(1);
});

test("TC-FR-RCP-05-06 空白付きの組を確認し重複を加算する", async ({ page }) => {
  await page.goto("#/receipt");
  await paste(page, "にんじん, 1 未知, 2 にんじん, 2 鶏卵, 1");
  const rows = page.locator(".receipt-review-row");
  await expect(rows).toHaveCount(3);
  for (const order of [1, 3, 4]) {
    await expect(
      page.getByRole("checkbox", { name: `1 行目の ${order} 品目を登録する` }),
    ).toHaveCount(1);
    await expect(
      page.getByRole("group", { name: `1 行目の ${order} 品目の量の単位` }),
    ).toHaveCount(1);
  }
  await expect(page.getByText("未知, 2", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "3 件を登録" }).click();
  await expect
    .poll(
      async () =>
        (await savedItems(page)).find(
          (item: { displayName: string }) => item.displayName === "にんじん",
        )?.quantity,
    )
    .toEqual({ kind: "count", count: 3 });
  await expect.poll(() => savedItems(page)).toHaveLength(2);
});

test("TC-FR-RCP-06-03 ml の換算を確認して修正し、負数を登録しない", async ({
  page,
}) => {
  await page.goto("#/receipt");
  await paste(page, "• にんじん,200mL 鶏卵,−1/2個");
  const row = page.locator(".receipt-review-row").first();
  await expect(row).toContainText("量を確かめてください");
  await expect(row).toContainText(
    "ml を 1 ml ≒ 1 g の概算で換算しました。重さを確認してください",
  );
  await expect(page.getByText("鶏卵,−1/2個", { exact: true })).toBeVisible();
  await row.getByRole("textbox", { name: "1 行目の 1 品目の量" }).fill("150");
  await page.getByRole("button", { name: "1 件を登録" }).click();
  await expect.poll(() => savedItems(page)).toHaveLength(1);
  const items = await savedItems(page);
  expect(items).toHaveLength(1);
  expect(items[0].quantity).toMatchObject({
    kind: "weight",
    grams: 150,
    unit: "g",
  });
});
