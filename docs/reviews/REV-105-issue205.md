# レビュー記録 REV-105: Issue #205（PR #208）開発者向けの構成・データの流れ・画面遷移図

- 対象: PR #208、コミット `bcb1706`（`git diff origin/main...HEAD`、2 ファイル）
- 日付: 2026-12-07
- 作成者: PR #208 の作成者（本レビューでは特定していない）
- レビュアー: Codex（別セッション）
- 結果: 承認（再レビュー）
- 対象ケース: TC-IT11-DOC-01（DES-DEV-07、H-30）

## 指摘と対応

| # | 重大度 | 箇所 | 指摘 | 対応 |
|---|---|---|---|---|
| 1 | 要修正 | `docs/architecture.md` 8・19〜24 行 | アーキテクチャ図の実線を「実行時の参照・呼び出し」と説明しているが、`src/ui/`・`src/core/`・`src/data/` から `src/types.ts` への矢印は型への依存である。例えば `src/core/analyze.ts` 7 行と `src/ui/foodData.ts` 2 行は `import type` であり、実行時の呼び出しではない。凡例と矢印を、実行時の依存と型だけの依存を区別してコードに合わせること。 | 解消。3 本を「型のみ」の点線にし、凡例を分けた。対象の `import type` と一致 |
| 2 | 要修正 | `docs/architecture.md` 97〜98 行 | `Register → Home` の矢印に「最新はホーム、過去は詳細」とあり、過去の買い物からも Home に進むように読める。`src/ui/screens/RegisterScreen.tsx` 329〜346 行では最新だけ Home、過去は `historyDetail` に進む。2 本の矢印それぞれに対応する条件を記すこと。 | 解消。Home は最新、履歴詳細は過去の買い物から戻る場合と明記し、`navigate` の分岐と一致 |
| 3 | 要修正 | `docs/traceability.md`、PR 差分 | DES-DEV-07 と TC-IT11-DOC-01 を実現する `docs/architecture.md` と Issue #205 の対応がトレーサビリティマトリクスにない。`docs/04_test/test-spec-it11.md` 22 行にケースは定義済みで、AGENTS.md の完了条件 3 はトレーサビリティの更新を求めている。SRS の新規要求を作らず、IT11-PLAN の文書成果物から設計・ケース・成果物へ辿れる行を追加すること。 | 解消。IT11-PLAN の文書成果物、#205、DES-DEV-07、TC-IT11-DOC-01、`docs/architecture.md` を 1 行で対応付けた |
| 4 | 軽微 | `docs/architecture.md` 48・75 行 | エネルギーが「0」の場合だけ `insufficient` になる表記だが、`src/core/analyze.ts` 137〜145 行は `nonStapleEnergy <= 0` を条件にしている。境界条件を「0 以下」に合わせること。 | 解消。説明と矢印を「主食を加える前のエネルギーが 0 以下」にし、`nonStapleEnergy <= 0` と一致 |

## 確かめたこと

- **アーキテクチャ（初回）:** `src/ui/App.tsx` 8〜31 行、`src/core/analyze.ts` 1〜26 行、`src/data/foodShelves.ts` 1〜2 行、`src/ui/storage.ts` 39〜46・117 行を照合した。UI → core・data、core → data・types、data → types の依存方向と、UI から保存処理を通って localStorage に至る経路は概ね一致した。型だけの依存は指摘 #1 として記録した。
- **生成・配信:** `package.json` の `convert:mext`、`scripts/convert-mext-foods.py` 220〜242 行、`vite.config.ts`、`.github/workflows/ci.yml` の check・e2e・deploy を照合した。選択 JSON → 変換スクリプト → `foods.json`、Vite → `dist/`、main への push 後に check・e2e を通った deploy が Pages に渡す順序は設定上の経路と一致する。ワークフローの実行結果や公開 URL の動作は確認していない。
- **データの流れ（初回）:** `src/ui/screens/RegisterScreen.tsx` 233〜272 行の代表食品と dispatch、`src/ui/screens/ReceiptScreen.tsx` 94〜104・157〜172・177〜224 行と `src/core/receipt.ts` 143〜154・214〜239 行の直接一致優先・言い換え・一括登録、`src/ui/App.tsx` 35〜45・163〜170 行と `src/core/basketSession.ts` 24〜53 行の状態更新を照合した。`src/ui/shoppingAnalysisCache.ts` 17〜36 行のキャッシュ分岐、`src/core/shoppingAnalysis.ts` 6〜16 行の変換と分析、`src/core/analyze.ts` 98〜162 行の抽出・換算・主食追加・集計・判定、`src/ui/App.tsx` 254〜263 行から HomeScreen への結果渡しも順序が一致した。エネルギーの境界は指摘 #4 として記録した。
- **保存:** `src/ui/App.tsx` 137〜161 行と `src/ui/scheduleAfterPaint.ts` を照合した。状態から `saveAppState` へ進む経路、非表示時と `pagehide` 時の確定保存の説明はコードと一致する。
- **画面遷移（初回）:** `src/ui/route.ts` 20〜66・83〜105 行の 8 経路、買い物 ID のクエリと履歴詳細のパス、未知のハッシュのホーム解釈を確認した。`src/ui/App.tsx` 95〜133・172〜225・240〜332 行、`src/ui/components/Navigation.tsx`、各 `src/ui/screens/` の `navigate` を照合した。登録・レシートで ID を省いた場合の最新 ID への置換、不正・未知の ID の履歴への置換、各画面の入口は指摘 #2 を除き一致した。買い物が 0 件のときは ID なしの登録・レシート画面にとどまるという境界も、図の条件「買い物あり」と一致した。
- **文書と既存試験（初回）:** `docs/README.md` の入口追加、`docs/03_design/design-it11.md` 65〜75 行、`docs/04_test/test-spec-it11.md` 22 行を照合した。差分は文書 2 ファイルのみで、既存テストの削除・期待値の弱化やコード変更はなかった。トレーサビリティの不足は指摘 #3 として記録した。
- `git diff --check origin/main...HEAD` と `npm run format:check` は成功。typecheck・lint・test:coverage・build・E2E・CI は本レビューでは実行していない。

## 判定

初回は TC-IT11-DOC-01 と H-30 を未達と判定した。コミット `686b23d` の修正を下記のとおり再レビューし、図とコードの相違が解消したため承認する。外部の配信や実機での動作は、本レビューの結果に含めない。

## 再レビュー

- 対象: コミット `686b23d`（`docs/architecture.md`、`docs/traceability.md`）。2026-12-07 に `git show 686b23d` と現行コードを照合した。
- 指摘 #1: `src/ui/foodData.ts`、`src/core/analyze.ts`、`src/data/foodShelves.ts` の `src/types.ts` 参照は `import type`。図の型依存 3 本は点線で、実行時依存の実線と区別できる。
- 指摘 #2: `src/ui/screens/RegisterScreen.tsx` の戻る操作は、対象 ID が最新の買い物なら `home`、それ以外なら `historyDetail` に遷移する。図の 2 本の条件と一致する。
- 指摘 #3: `docs/traceability.md` の IT11 行から、計画の文書成果物、Issue、設計、テストケース、図のファイルへ辿れる。新しい SRS 要求は追加されていない。
- 指摘 #4: `src/core/analyze.ts` は主食追加前の `nonStapleEnergy <= 0` で `insufficient` を返す。図の説明と矢印の「0 以下」と一致する。
- 新しい問題: 修正差分の図・対応表と関連コードを確認した範囲では見つからなかった。`git diff --check 686b23d^ 686b23d` は成功。外部配信、実機、CI の実行結果は今回確認していない。
- 結果: **承認（再レビュー）**。TC-IT11-DOC-01 と H-30 のコード照合を満たす。
