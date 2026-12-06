# 開発者向けの構成と処理の流れ

- 対象: IT11-PLAN の文書成果物、DES-DEV-07（Issue #205）
- 読み方: 矢印は各図の説明に従う。画面内の開閉や入力段階は画面遷移に含めない。

## アーキテクチャ

実線は実行時の参照・呼び出しを表す。`src/types.ts` への「型のみ」と記した点線は、実行時には残らない型への依存を表す。生成・ビルド・配信の点線は、ブラウザでの実行とは別の経路を表す。`src/ui/` が React とブラウザ API の境界を持ち、`src/core/` は純粋な処理、`src/data/` は静的定義を持つ。保存先はブラウザの localStorage である。

```mermaid
flowchart LR
  subgraph runtime[アプリの構成・依存]
    UI["src/ui/ React 画面"]
    Core["src/core/ 純粋な処理"]
    Data["src/data/ 静的定義"]
    Types["src/types.ts 型"]
    Storage["src/ui/storage.ts"]
    Local["localStorage"]
    UI --> Core
    UI --> Data
    UI -.->|型のみ| Types
    Core --> Data
    Core -.->|型のみ| Types
    Data -.->|型のみ| Types
    UI --> Storage --> Local
  end
  subgraph delivery[生成・ビルド・配信]
    Script["scripts/convert-mext-foods.py"]
    Selection["scripts/food-selection.json"]
    Foods["src/data/foods.json"]
    Vite["Vite build"]
    Dist["dist/"]
    Pages["GitHub Pages"]
    Selection -.-> Script
    Script -.-> Foods
    Foods -.-> Vite
    UI -.-> Vite
    Core -.-> Vite
    Data -.-> Vite
    Vite -.-> Dist -.-> Pages
  end
```

照合箇所: [DES-PKG-01〜05](03_design/design-it01.md)、[`src/ui/App.tsx`](../src/ui/App.tsx)、[`src/ui/storage.ts`](../src/ui/storage.ts)、[`src/ui/foodData.ts`](../src/ui/foodData.ts)、[`src/core/analyze.ts`](../src/core/analyze.ts)、[`src/data/foods.json`](../src/data/foods.json)、[`scripts/convert-mext-foods.py`](../scripts/convert-mext-foods.py)、[`scripts/food-selection.json`](../scripts/food-selection.json)、[`vite.config.ts`](../vite.config.ts)、[`.github/workflows/ci.yml`](../.github/workflows/ci.yml)。生成は `npm run convert:mext` を実行したときの経路であり、CI の deploy job は `main` への push と check・e2e の成功後に `dist/` を Pages に渡す。

## データの流れ

実線は登録から判定表示まで、点線はレシート貼り付けの入口、保存は右側の別経路を表す。キャッシュに結果がある場合は分析を呼び直さない。判定に使える行が足りない場合や主食を加える前のエネルギーが 0 以下の場合、`analyzeBasket` は途中で `insufficient` を返す。

```mermaid
flowchart TD
  Pick["登録画面: 食品群の代表食品を選択"] --> Dispatch["App.tsx: dispatch"]
  Paste["レシート画面: テキストを貼り付け"] -.-> Parse["parseReceiptText: 登録名・手入力名の直接一致 → 言い換え"]
  Parse -.-> Review["確認・選択"]
  Review -.-> Many["registerMany で一括登録"]
  Many -.-> Dispatch
  Dispatch --> Session["basketSessionReducer"]
  Session --> Reducer["basketReducer"]
  Reducer --> State["AppState: 買い物・手入力食品・属性"]
  State --> Latest["App.tsx: latestShopping と state"]
  Latest --> Cache["createShoppingAnalysisCache().analyze"]
  Cache -->|キャッシュあり| Result["AnalysisResult"]
  Cache -->|キャッシュなし| Shopping["analyzeShopping"]
  Shopping --> Convert["toRegisteredItems: 対象の買い物を分析用の行に変換"]
  Convert --> Basket["analyzeBasket"]
  Basket --> Filter["数量が正でエネルギーデータのある行を抽出"]
  Filter -->|判定可能| Weight["各行: unitWeightFor → edibleGrams"]
  Weight --> Before["sumNutrients: 主食を加える前のエネルギー"]
  Before --> Staple["必要なら主食を加える"]
  Staple --> Total["sumNutrients: 合計"]
  Total --> Ratios["割合・基準値を求める"]
  Ratios --> Judge["judgeBalance"]
  Judge --> Result
  Filter -->|品目不足| Result
  Before -->|エネルギー 0 以下| Result
  Result --> App["App.tsx"] --> Home["HomeScreen の BalancePanel"]
  State --> Save["App.tsx → saveAppState"] --> Local["localStorage"]
```

照合箇所: [`src/ui/screens/RegisterScreen.tsx`](../src/ui/screens/RegisterScreen.tsx)、[`src/ui/screens/ReceiptScreen.tsx`](../src/ui/screens/ReceiptScreen.tsx)、[`src/core/receipt.ts`](../src/core/receipt.ts)、[`src/core/basketSession.ts`](../src/core/basketSession.ts)、[`src/core/basket.ts`](../src/core/basket.ts)、[`src/ui/App.tsx`](../src/ui/App.tsx)、[`src/ui/shoppingAnalysisCache.ts`](../src/ui/shoppingAnalysisCache.ts)、[`src/core/shoppingAnalysis.ts`](../src/core/shoppingAnalysis.ts)、[`src/core/analyze.ts`](../src/core/analyze.ts)、[`src/core/quantity.ts`](../src/core/quantity.ts)、[`src/core/nutrition.ts`](../src/core/nutrition.ts)、[`src/core/balance.ts`](../src/core/balance.ts)、[`src/ui/screens/HomeScreen.tsx`](../src/ui/screens/HomeScreen.tsx)、[`src/ui/components/BalancePanel.tsx`](../src/ui/components/BalancePanel.tsx)、[`src/ui/storage.ts`](../src/ui/storage.ts)。保存は `App.tsx` の `useLayoutEffect` から予約され、非表示への遷移と `pagehide` では確定保存する。

## 画面遷移

箱は `route.ts` のハッシュ経路を表す。`Navigation` はホーム・登録・詳細・設定への共通の入口で、登録タブは最新の買い物を対象にする。`?shopping=<id>` は登録・レシート・栄養詳細で対象の買い物を指定する。履歴詳細ではクエリではなく `#/history/:id` のパスに ID を入れる。

```mermaid
flowchart LR
  Nav["Navigation: 共通タブ"] --> Home["#/ ホーム"]
  Nav --> Register["#/register 登録"]
  Nav --> Balance["#/balance 栄養詳細"]
  Nav --> Settings["#/settings 設定"]
  Home -->|登録| Register
  Home -->|栄養詳細| Balance
  Home -->|履歴| History["#/history 履歴"]
  Home -->|新しい買い物を作成| HistoryDetail["#/history/:id 買い物詳細"]
  Register -->|レシートから登録| Receipt["#/receipt レシート"]
  Register -->|最新の買い物から戻る| Home
  Register -->|過去の買い物から戻る| HistoryDetail
  Receipt -->|登録画面へ戻る| Register
  Receipt -->|一括登録後: 最新| Home
  Receipt -->|一括登録後: 過去| HistoryDetail
  History -->|買い物を選択| HistoryDetail
  History -->|ホーム| Home
  HistoryDetail -->|対象へ登録| Register
  HistoryDetail -->|対象の栄養詳細| Balance
  HistoryDetail -->|履歴・削除後| History
  HistoryDetail -->|ホーム| Home
  Balance -->|登録| Register
  Settings -->|食品一覧| Foods["#/foods 食品一覧"]
  Auto["自動転送"] -.->|登録・レシートで ID 省略、買い物あり| Register
  Auto -.->|登録・レシートで ID 省略、買い物あり| Receipt
  Auto -.->|不正・未知の買い物 ID| History
```

照合箇所: [`src/ui/route.ts`](../src/ui/route.ts)、[`src/ui/components/Navigation.tsx`](../src/ui/components/Navigation.tsx)、[`src/ui/App.tsx`](../src/ui/App.tsx)、[`src/ui/screens/HomeScreen.tsx`](../src/ui/screens/HomeScreen.tsx)、[`src/ui/screens/RegisterScreen.tsx`](../src/ui/screens/RegisterScreen.tsx)、[`src/ui/screens/ReceiptScreen.tsx`](../src/ui/screens/ReceiptScreen.tsx)、[`src/ui/screens/HistoryScreen.tsx`](../src/ui/screens/HistoryScreen.tsx)、[`src/ui/screens/HistoryDetailScreen.tsx`](../src/ui/screens/HistoryDetailScreen.tsx)、[`src/ui/screens/BalanceDetailScreen.tsx`](../src/ui/screens/BalanceDetailScreen.tsx)、[`src/ui/screens/SettingsScreen.tsx`](../src/ui/screens/SettingsScreen.tsx)。登録・レシートの ID 省略時は買い物があれば最新 ID 付きの同じ画面に置き換える。不正な ID または存在しない ID は履歴へ置き換える。未知のハッシュはホームとして解釈する。
