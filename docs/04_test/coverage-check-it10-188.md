# IT10 core 網羅率の検査記録（Issue #188）

- テストケース: TC-NFR-09-01
- 対象: NFR-09、QA-02 / DES-DEV-05
- 検査日時: 2026-12-01 16:05〜16:07 JST
- 検査した版: `4f95c4510c65da9fb7bda811fdec9a6d6668d736`（検査時の worktree に未コミットの変更なし）
- 環境: Linux 6.18.58.1-microsoft-standard-WSL2 x86_64、Node.js v22.23.2、npm 10.9.8、Vitest 5.0.4、v8 coverage

## 手順と証拠

1. `vite.config.ts` の `test.coverage` を読む。対象は `src/core/**/*.{ts,tsx}`、除外は `src/core/**/*.test.ts`、命令網羅率（`statements`）の閾値は 80%。
2. `npm run test:coverage` を実行し、終了コードとコンソールの集計を確認する。生成物は `coverage/coverage-final.json`。このディレクトリは Git 管理外のため、再確認時は同じコマンドで生成する。
3. `src/core/` の `.ts`・`.tsx` からテストファイルを除いた一覧と、`coverage/coverage-final.json` のキーを照合する。対象外のファイルが混ざらないことも確認する。

## 観測結果

| 項目 | 結果 |
| --- | --- |
| 単体テスト | 31 ファイル、853 件成功 |
| 命令網羅率 | 97.47%（733 / 752 命令） |
| 閾値 | 80%。17.47 ポイント上回る |
| コマンドの終了コード | 0 |
| 対象ファイル | `src/core/` の実装 13 ファイルすべてが JSON に存在。対象漏れ・対象外ファイルの混入ともに 0 件 |

照合した 13 ファイル: `analyze.ts`、`balance.ts`、`basket.ts`、`basketSession.ts`、`catalog.ts`、`manualFoods.ts`、`nutrition.ts`、`profile.ts`、`quantity.ts`、`receipt.ts`、`shoppingAnalysis.ts`、`storage.ts`、`suggestions.ts`。テキスト形式の表には 100% の `manualFoods.ts`、`profile.ts`、`receipt.ts`、`shoppingAnalysis.ts` が表示されないが、JSON には 4 ファイルとも含まれる。集計値には core 以外の値を使っていない。

TC-NFR-09-01 は合格。対象漏れも閾値未達もなかったため、設定と core テストの修正は不要。IT06 当時の網羅率は、この検査から推定しない。

## 未確認の範囲

この記録は上記 worktree でのローカル実行結果。Issue #188 の PR・main の CI 実行結果と E2E は、この検査では確認していない。
