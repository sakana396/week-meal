# トレーサビリティマトリクス

- 文書 ID: TRC-001
- 対象: 反復 1（IT01）・反復 2（IT02）の範囲。反復ごとに行を追加する

要求から設計・テスト・実装までの対応を表す。実装の担当者（エージェントを含む）は、自分が担当した要求の行だけを更新する。

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-ING-03 | #3 | DES-CAT-06 | TC-FR-ING-03-01〜03 | src/core/catalog.ts | 実装済み（検索の正規化） |
| FR-ING-04 | #3, #46, #59 | DES-CAT-04, DES-CAT-06, DES-FDB-04 | TC-FR-ING-04-01〜05（04 は順位取得とデータ重複検査） | src/core/catalog.ts（並び順）, src/data/integrity.test.ts（順位表の重複）, src/ui/screens/RegisterScreen.tsx（検索結果） | 実装済み（単体。画面の優先表示は IT02 の行を参照） |
| FR-ING-05 | #3, #59 | DES-CAT-01〜03, DES-FDB-04 | TC-FR-ING-05-01〜10, TC-NFR-11-08 | src/core/catalog.ts（まとめ・代表食品）, src/data/foodDisplayNames.ts（代表食品の指定）, src/ui/screens/RegisterScreen.tsx（押して登録） | 実装済み（ゆではるさめの代表を明示。画面は IT02 の登録 E2E） |
| FR-ING-06 | #3, #5 | DES-CAT-01 | TC-FR-ING-06-01〜20 | src/core/catalog.ts | 実装済み |
| FR-ING-09 | #3, #4, #9, #20, #59 | DES-CAT-05, DES-FDB-01 | TC-FR-ING-09-01〜07, TC-FR-FDB-01-02 | src/core/catalog.ts, scripts/food-selection.json, src/ui/screens/RegisterScreen.tsx | 実装済み（米・パン・麺・調味料の棚がなく、しょうゆが出ないことを TC-FR-ING-09-06（E2E）で検証済み） |
| FR-FDB-01 | #4, #20, #59 | DES-FDB-01, 02, 06 | TC-FR-FDB-01-01〜03 | scripts/food-selection.json, src/data/foods.json, src/data/integrity.test.ts | 実装済み（9 件を除外。原典再生成・候補関数の結合確認の未実施範囲は docs/04_test/food-selection-review-it03.md） |
| FR-FDB-02 | #4, #59 | DES-FDB-01, 02, 06 | TC-FR-FDB-02-01〜04, TC-FR-FDB-01-03 | scripts/convert-mext-foods.py, scripts/food-selection.json, src/data/foods.json | 実装済み（今回は既存データを再絞り込み。原典 Excel からの再生成は未実施） |
| FR-QTY-01 | #5 | DES-QTY-02 | TC-FR-QTY-01-01〜04 | src/core/quantity.ts | 実装済み（換算。個数 1 の登録は #9） |
| FR-QTY-02 | #5 | DES-QTY-01, 02 | TC-FR-QTY-02-01〜05 | src/core/quantity.ts, src/data/unitWeights.ts | 実装済み |
| FR-QTY-03 | #5 | DES-QTY-02 | TC-FR-QTY-02-01, TC-FR-QTY-03-01, 02 | src/core/quantity.ts | 実装済み |
| FR-QTY-05 | #5, #8 | DES-QTY-02, DES-ANL-01 | TC-FR-QTY-05-01〜05 | src/core/quantity.ts, src/core/analyze.ts | 実装済み |
| FR-QTY-06 | #5 | DES-QTY-02 | （査閲: グラムを入力させる引数がない） | src/core/quantity.ts | 実装済み |
| FR-STP-03 | #7, #8 | DES-NUT-02, DES-STP-01, DES-ANL-01 | TC-FR-STP-03-01〜08 | src/core/nutrition.ts, src/core/analyze.ts | 実装済み（計算。設定画面は IT02） |
| FR-STP-04 | #6 | DES-BAL-02 | TC-FR-STP-04-01〜05 | src/core/balance.ts, src/core/profile.ts | 実装済み（計算。設定画面は IT02） |
| FR-NUT-01 | #7 | DES-NUT-01 | TC-FR-NUT-01-01〜05 | src/core/nutrition.ts | 実装済み |
| FR-NUT-02 | #7 | DES-NUT-03 | TC-FR-NUT-02-01, 02 | src/core/nutrition.ts | 実装済み |
| FR-NUT-03 | #7, #8 | DES-NUT-03, DES-ANL-01 | TC-FR-NUT-03-01, 02 | src/core/nutrition.ts, src/core/analyze.ts | 実装済み |
| FR-NUT-04 | #7 | DES-NUT-04 | TC-FR-NUT-04-01〜03 | src/core/nutrition.ts | 実装済み |
| FR-NUT-05 | #7 | DES-NUT-01, 03 | TC-FR-NUT-05-01〜03 | src/core/nutrition.ts | 実装済み（計算。画面の表示は #9） |
| FR-NUT-06 | #8 | DES-ANL-01 | TC-FR-NUT-06-01, 02 | src/core/analyze.ts | 実装済み |
| FR-BAL-01 | #6, #8 | DES-BAL-01, 02, 04 | TC-FR-BAL-01-01〜04 | src/data/dietaryReference.ts, src/core/balance.ts, src/core/analyze.ts | 実装済み |
| FR-BAL-02 | #8 | DES-BAL-04 | TC-FR-BAL-02-01〜07 | src/core/balance.ts | 実装済み |
| FR-BAL-03 | #8 | DES-BAL-04 | TC-FR-BAL-03-01〜06 | src/core/balance.ts | 実装済み |
| FR-BAL-04 | #8 | DES-BAL-03 | TC-FR-BAL-04-01 | src/core/balance.ts | 実装済み |
| FR-BAL-05 | #8 | DES-BAL-05 | TC-FR-BAL-05-01〜03 | src/core/analyze.ts | 実装済み（判定。画面の表示は #9） |
| FR-UI-01 | #9 | DES-UI-01 | TC-FR-UI-01-01, 02 | src/App.tsx（BalancePanel） | 実装済み（IT01 の暫定表示。画面は手動確認待ち、IT02 で E2E） |
| FR-UI-07 | #9 | DES-UI-01 | TC-FR-UI-01-01 | src/App.tsx（BalancePanel） | 実装済み（画面は手動確認待ち、IT02 で E2E） |
| NFR-07 | #9 | DES-UI-01 | TC-FR-UI-01-01 | src/App.tsx, src/App.css | 実装済み（画面は手動確認待ち、IT02 で E2E） |
| NFR-08 | #2 | DES-PKG-01, 05 | TC-NFR-08-01〜03 | eslint.config.js | 実装済み |
| NFR-09 | #2 | DES-DEV-02 | TC-QA-02-01 | vite.config.ts | 実装済み |
| NFR-10 | #2 | DES-DEV-04 | TC-NFR-10-01 | eslint.config.js, tsconfig.app.json | 実装済み |
| NFR-11 | #4, #5, #59 | DES-FDB-04, 06 | TC-NFR-11-01〜08, TC-FR-FDB-01-03 | src/data/integrity.test.ts | 実装済み |
| NFR-15 | #7 | DES-NUT-01〜04 | TC-FR-NUT-01-01, 02-01, 04-01, TC-FR-STP-03-01 | src/core/nutrition.test.ts | 実装済み |
| QA-01 | #2, #138 | DES-DEV-03 | TC-QA-01-01〜03 | .github/workflows/ci.yml | 実装済み（#138: 起動条件と job の維持を静的確認。GitHub 上の実行は未確認） |
| QA-02 | #2 | DES-DEV-02 | TC-QA-02-01 | vite.config.ts | 実装済み |
| QA-09 | #5, #6, #59 | DES-QTY-01, DES-BAL-01, DES-FDB-06 | TC-FR-QTY-02-05、査閲（基準値の出典: REV-007） | src/data/unitWeights.ts, src/data/dietaryReference.ts, docs/04_test/food-selection-review-it03.md | 実装済み（#59 の食品データの原典照合は未実施と明記） |

## 反復 2（IT02）

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-ING-01 | #24, #34 | DES-BSK-01, DES-UI-21, 30 | TC-FR-ING-01-01〜12 | src/core/basket.ts, src/ui/screens/RegisterScreen.tsx, src/ui/registerMessage.ts | 実装済み |
| FR-ING-02 | #34 | DES-UI-32 | IT01 の core テスト（画面の棚絞り込みは未検証） | src/ui/screens/RegisterScreen.tsx | 実装済み（画面は査閲） |
| FR-ING-03 | #34 | DES-UI-32 | （IT01 の core のテスト。画面は E2E の登録の操作 TC-FR-ING-01-06・07-01・09-06） | src/ui/screens/RegisterScreen.tsx | 実装済み |
| FR-ING-04 | #34, #46 | DES-UI-33 | TC-FR-ING-04-01〜05（core。画面の優先表示は未検証） | src/ui/screens/RegisterScreen.tsx | 実装済み（画面は査閲） |
| FR-ING-05 | #34 | DES-UI-30 | （IT01 の core のテスト。画面は E2E の登録の操作 TC-FR-ING-01-06・07-01・09-06） | src/ui/screens/RegisterScreen.tsx | 実装済み |
| FR-ING-06 | #34 | DES-UI-30 | IT01 の core テスト（画面の別名表示は未検証） | src/ui/screens/RegisterScreen.tsx | 実装済み（画面は査閲） |
| FR-ING-07 | #34 | DES-UI-31 | TC-FR-ING-07-01 | src/ui/screens/RegisterScreen.tsx | 実装済み |
| FR-ING-09 | #23, #34 | DES-UI-32, 34 | （IT01 の TC-FR-ING-09-01〜07） | src/ui/screens/RegisterScreen.tsx | 実装済み |
| FR-FDB-03 | #34 | DES-UI-35 | TC-FR-ING-08-01〜10（画面の手入力は未検証） | src/ui/screens/RegisterScreen.tsx | 実装済み（画面は査閲） |
| FR-BAL-05 | #27 | DES-ANL-03, DES-UI-41 | TC-FR-BAL-05-04, 05 | src/core/analyze.ts, src/ui/components/BalancePanel.tsx | 実装済み |
| FR-NUT-05 | #27 | DES-ANL-03, DES-UI-41 | TC-FR-BAL-05-05（画面の注記は未検証） | src/core/analyze.ts, src/ui/components/BalancePanel.tsx | 実装済み（画面は査閲） |
| FR-UI-01 | #27 | DES-UI-20, 41 | TC-FR-UI-01-01, 02（E2E） | src/ui/screens/HomeScreen.tsx, src/ui/components/BalancePanel.tsx | 実装済み |
| FR-UI-07 | #27 | DES-UI-41 | （E2E） | src/ui/components/BalancePanel.tsx | 実装済み |
| NFR-07 | #27, #28 | DES-UI-22, 41 | TC-FR-UI-05-07 | src/ui/components/BalancePanel.tsx, src/ui/screens/BalanceDetailScreen.tsx, src/ui/App.css | 実装済み |
| CST-04 | #34 | DES-UI-37 | （査閲: 食品データにない商品の成分値を作る処理がない。手入力だけ） | src/ui/screens/RegisterScreen.tsx | 実装済み |
| FR-ING-08 | #24, #34, #56 | DES-BSK-04, 08, DES-UI-35, DES-MAN-01, DES-STO-08 | TC-FR-ING-08-01〜11（画面の手入力は未検証）、TC-FR-ING-08-02（IT03 で保持に変更）、TC-FR-ING-15-01 | src/core/basket.ts, src/ui/screens/RegisterScreen.tsx, src/ui/format.ts, src/core/storage.ts, e2e/manual-memory.spec.ts | 実装済み（IT03 の台帳保持。E2E 成功（ローカル・CI）。フォーム改善は別 Issue） |
| FR-QTY-01 | #24 | DES-BSK-01 | TC-FR-ING-01-01, 02 | src/core/basket.ts | 一部実装（#24: 登録時は個数 1。画面は #27） |
| FR-STP-04 | #24, #29 | DES-BSK-05, DES-UI-23 | TC-FR-STP-01-01, 02 | src/core/basket.ts, src/ui/screens/SettingsScreen.tsx | 実装済み |
| FR-NUT-06 | #24 | DES-BSK-07 | TC-FR-NUT-06-03 | src/core/basket.ts | 実装済み（IT01 の analyzeBasket と合わせて） |
| FR-ING-10 | #24, #27 | DES-BSK-02, 04, DES-UI-40 | TC-FR-ING-10-01〜08 | src/core/basket.ts, src/ui/components/ItemRow.tsx | 実装済み |
| FR-ING-11 | #24, #27, #84 | DES-BSK-03, DES-UI-40 → DES-SHP-01〜03 | TC-FR-ING-11-01, 02 → TC-FR-ING-17-01、TC-FR-NUT-07-01 | src/core/basket.ts, src/ui/components/ItemRow.tsx | IT04 で要求・操作を廃止（旧実装と試験は履歴） |
| FR-ING-12 | #24, #27, #84 | DES-BSK-03, DES-UI-40 → DES-SHP-02 | TC-FR-ING-12-01 → TC-FR-ING-20-01 | src/core/basket.ts, src/ui/components/ItemRow.tsx | IT04 で要求・操作を廃止（旧実装と試験は履歴） |
| FR-ING-13 | #34 | DES-UI-36 | （査閲: 1 食ごとの記録の入口がない） | src/ui/ | 実装済み |
| FR-QTY-04 | #24, #27 | DES-BSK-02 | TC-FR-QTY-04-01〜04, TC-FR-ING-10-07, 08 | src/core/basket.ts, src/ui/components/ItemRow.tsx | 実装済み |
| FR-STP-01 | #24, #29 | DES-BSK-05, DES-UI-23 | TC-FR-STP-01-01〜03 | src/core/basket.ts, src/ui/screens/SettingsScreen.tsx | 実装済み |
| FR-STP-02 | #24, #29 | DES-BSK-05, DES-UI-23 | TC-FR-STP-01-01〜03 | src/core/basket.ts, src/ui/screens/SettingsScreen.tsx | 実装済み |
| FR-STP-05 | #29 | DES-UI-23 | TC-FR-STP-05-01（IT01 の TC-FR-STP-04-05 も） | src/core/profile.ts, src/ui/screens/SettingsScreen.tsx | 実装済み |
| FR-UI-02 | #26, #85 | DES-UI-10〜14, 20〜24、DES-UI-46 | TC-FR-UI-02-01〜05、TC-FR-ING-17-03〜05 | src/ui/App.tsx, src/ui/route.ts, src/ui/components/Navigation.tsx, src/ui/screens/HistoryDetailScreen.tsx | #85 の最小詳細まで実装済み |
| FR-UI-03 | #27 | DES-UI-20 | （E2E） | src/ui/screens/HomeScreen.tsx, src/ui/components/Navigation.tsx | 実装済み |
| FR-UI-04 | #34 | DES-UI-21, 31 | （E2E） | src/ui/screens/RegisterScreen.tsx | 実装済み |
| FR-UI-05 | #28 | DES-UI-22, DES-BAL-06 | TC-FR-UI-05-01〜08 | src/core/balance.ts, src/core/analyze.ts, src/data/dietaryReference.ts, src/ui/screens/BalanceDetailScreen.tsx | 実装済み |
| FR-UI-06 | #27, #28 | DES-UI-20, 22, 41 | TC-FR-UI-05-07 | src/ui/components/BalancePanel.tsx, src/ui/screens/BalanceDetailScreen.tsx | 実装済み |
| FR-UI-08 | #34 | DES-UI-24 | TC-FR-UI-08-01 | src/ui/screens/FoodsScreen.tsx | 実装済み |
| FR-UI-09 | #29 | DES-UI-23 | TC-FR-STP-01-02 | src/ui/screens/SettingsScreen.tsx | 実装済み |
| FR-SYS-01 | #24, #25, #26, #56 | DES-STO-01〜07, DES-UI-13, DES-STO-08, 09、DES-UI-50 | TC-FR-SYS-01-01〜10、TC-NFR-13-12〜14 | src/core/basket.ts, src/core/storage.ts, src/ui/storage.ts, src/ui/App.tsx, e2e/manual-memory.spec.ts | 実装済み（版 2。移行の E2E 成功（ローカル・CI）） |
| FR-SYS-02 | #26 | DES-UI-13 | （査閲: ログインの画面・外部の認証を持たない） | src/ui/App.tsx | 実装済み |
| IF-01〜05 | #26, #30 | DES-UI-20〜24, DES-E2E-02, 05 | TC-IF-02-01, 02, TC-IF-03-01 | src/ui/App.css, src/ui/components/Navigation.tsx, e2e/screens.spec.ts | 実装済み（IF-01 は査閲、IF-02 の主な流れはタップ・キーボードで確認、IF-03〜05 は E2E） |
| NFR-01 | #30 | DES-E2E-03 | （実演: IT02 の振り返りで本人が確かめる） | src/ui/screens/HomeScreen.tsx, src/ui/screens/RegisterScreen.tsx | 未検証（本人の確認待ち） |
| NFR-02 | #30, #56 | DES-E2E-03, DES-UI-43 | TC-NFR-02-01、TC-FR-ING-15-04 | e2e/register-home.spec.ts, e2e/manual-memory.spec.ts | 実装済み（覚えた食品の 2 タップ登録。追加 E2E 成功（ローカル・CI）） |
| NFR-12 | #25, #26, #27, #30, #56 | DES-STO-02〜06, DES-UI-13, DES-E2E-04, DES-STO-08, 09、DES-UI-50 | TC-NFR-12-01, 02, 07〜36、TC-NFR-13-14、TC-NFR-12-26（保持に変更）、TC-NFR-12-33（登録後まで強化） | src/core/storage.ts, src/ui/storage.ts, src/ui/components/StorageNotice.tsx, src/ui/App.tsx, e2e/register-home.spec.ts | 実装済み（退避不可時の保存停止。強化した E2E 成功（ローカル・CI）） |
| NFR-13 | #25, #56 | DES-STO-07, DES-STO-08 | TC-NFR-13-01〜11、TC-NFR-13-12〜14 | src/core/storage.ts, src/ui/storage.test.ts, e2e/manual-memory.spec.ts | 実装済み（版 1→2 の移行、未参照食品・来歴の往復。E2E 成功（ローカル・CI）） |
| QA-03 | #30 | DES-E2E-01〜06 | e2e/register-home.spec.ts, e2e/screens.spec.ts | playwright.config.ts, e2e/, .github/workflows/ci.yml | 実装済み |
| QA-09 | #28 | DES-BAL-06 | TC-FR-UI-05-01 | src/data/dietaryReference.ts（extraReferenceBasis にページと基準の種類） | 実装済み |

## 反復 3（IT03）

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-BAL-06 | #54 | DES-SUG-01〜03 | TC-FR-BAL-06-01〜05 | src/core/suggestions.ts, src/core/suggestions.test.ts | core 実装済み（画面はGの範囲） |
| FR-BAL-07 | #54 | DES-SUG-02, 03 | TC-FR-BAL-07-01〜06, 08 | src/core/suggestions.ts, src/core/balance.ts, src/core/suggestions.test.ts | core 実装済み（画面はGの範囲） |
| FR-NUT-06 | #54 | DES-SUG-01〜03 | TC-FR-NUT-06-04（単体部分） | src/core/suggestions.ts, src/core/suggestions.test.ts | core 実装済み（表示・保存・押下はGで検証） |
| NFR-08 | #54 | DES-SUG-01〜03 | TC-FR-BAL-06-04, TC-FR-NUT-06-04、既存lint | src/core/suggestions.ts, src/core/balance.ts | 実装済み（純粋関数・入力不変） |
| NFR-09 | #54 | DES-SUG-01〜03 | TC-FR-BAL-06-01〜05, TC-FR-BAL-07-01〜06, 08、既存の網羅率検査 | src/core/suggestions.test.ts | 実装済み（core 命令網羅率80%以上を検証） |
| FR-ING-15 | #56 | DES-MAN-01, DES-STO-08, DES-UI-43（一覧） | TC-FR-ING-15-01〜09、TC-NFR-13-12, 13 | src/core/manualFoods.ts, src/core/basket.ts, src/core/storage.ts, src/ui/screens/RegisterScreen.tsx, e2e/manual-memory.spec.ts | 実装済み（単体テスト成功。E2E 成功（ローカル・CI）） |
| FR-UI-06 | #55 | DES-COL-01, 02、DES-UI-01, 22, 41 | TC-FR-UI-06-01〜03、TC-FR-BAL-07-07 | src/ui/balanceTone.ts, src/ui/balanceTone.test.ts, src/core/suggestions.test.ts, src/ui/components/BalancePanel.tsx, src/ui/screens/BalanceDetailScreen.tsx, src/ui/App.css, e2e/balance-color.spec.ts | 実装済み。下限比は #54 の実装を再利用し、既存の異常値テスト名を 07-07 に修正。E2E 成功（ローカル・CI）。H-07 の色の違いは本人確認待ち |
| NFR-07 | #55 | DES-COL-01, 02 | TC-FR-UI-06-02, 03、TC-NFR-07-01 | src/ui/balanceTone.test.ts, src/ui/components/BalancePanel.tsx, src/ui/screens/BalanceDetailScreen.tsx, src/ui/App.css, e2e/balance-color.spec.ts | 単体検証済み。黒文字との赤〜黄 256 色の比は最小 5.252:1・最大 19.556:1、紫は約 11.879:1（全 257 色が 4.5:1 以上）。式・一次資料は TST-IT03 2.3。強制カラー E2E 成功（ローカル・CI）、一次資料の本文再取得と H-07 は査閲待ち |
| FR-ING-10 | #57 | DES-BSK-09、DES-UI-45 | TC-FR-ING-14-01〜05 | src/core/basketSession.ts, src/ui/App.tsx, src/ui/screens/HomeScreen.tsx, src/ui/components/ItemRow.tsx, e2e/undo-delete.spec.ts | 実装済み（削除の取り消し。単体検証済み、E2E 成功（ローカル・CI）） |
| FR-ING-14 | #57 | DES-BSK-09、DES-UI-45 | TC-FR-ING-14-01〜05 | src/core/basketSession.ts, src/core/basketSession.test.ts, src/ui/App.tsx, src/ui/screens/HomeScreen.tsx, src/ui/components/ItemRow.tsx, e2e/undo-delete.spec.ts | 実装済み（01〜04 の単体テスト。01〜03・05 の E2E 成功（ローカル・CI）。一時状態を保存・分析から分離） |
| FR-BAL-06 | #60 | DES-UI-42、DES-E2E-08 | TC-FR-BAL-06-06〜08 | src/ui/components/SupplementSuggestions.tsx, src/ui/screens/HomeScreen.tsx, src/ui/supplementPresentation.test.ts, src/ui/scheduleSuggestions.test.ts, e2e/supplement-suggestions.spec.ts | 実装済み（概算表示は単体で確認。同梱候補は全件目安重量あり。E2E 成功（ローカル・CI）。固定枠・候補入替・削除後の候補登録も E2E 成功（ローカル・CI）） |
| FR-BAL-07 | #60 | DES-UI-42 | TC-FR-BAL-07-02（注意表示） | src/ui/components/SupplementSuggestions.tsx, src/ui/supplementPresentation.test.ts | 実装済み（新しい過剰・不足・既存過剰の悪化を栄養素名で表示し、表示単体試験で確認） |
| FR-NUT-06 | #60 | DES-UI-42 | TC-FR-NUT-06-04（画面部分） | src/ui/App.tsx, src/ui/components/SupplementSuggestions.tsx, e2e/supplement-suggestions.spec.ts | 実装済み（実際の判定と候補計算を分離。表示だけでは保存・判定不変、選んだ候補のみ登録する E2E 成功（ローカル・CI）） |
| FR-QTY-01 | #60 | DES-UI-42 | TC-FR-BAL-06-06、TC-FR-NUT-06-04 | src/ui/components/SupplementSuggestions.tsx, e2e/supplement-suggestions.spec.ts | 実装済み（既存 register action と registerMessage を再利用し1単位登録。E2E 成功（ローカル・CI）） |
| NFR-03 | #60 | DES-UI-42 | TC-NFR-03-03（候補の表示）、TC-FR-BAL-06-08（予約中止） | src/ui/App.tsx, src/ui/scheduleSuggestions.ts, src/ui/scheduleSuggestions.test.ts, src/ui/components/SupplementSuggestions.tsx | 実装済み（2回の描画コールバックとタイマー後に計算。revision で古い予約・結果を破棄し、画面反映時に候補 revision を更新。時間計測・予算判定は Issue I） |
| QA-03 | #60 | DES-E2E-08 | TC-FR-BAL-06-06〜08、TC-FR-NUT-06-04 | e2e/supplement-suggestions.spec.ts | E2E 成功（ローカル・CI）。マウス操作を mobile / desktop の画面幅で検証。修正分も E2E 成功（ローカル・CI） |
| FR-ING-08 | #58 | DES-UI-43（フォーム） | TC-FR-ING-08-12, 13 | src/ui/screens/RegisterScreen.tsx, src/ui/App.css, e2e/manual-input.spec.ts | 実装済み（検索語の明示引き継ぎ・成分折りたたみ。E2E 成功（ローカル・CI）） |
| FR-ING-16 | #58 | DES-MAN-02, DES-UI-44, DES-STO-08（来歴） | TC-FR-ING-16-01〜04 | src/core/manualFoods.ts, src/core/manualFoods.test.ts, src/core/storage.test.ts, src/ui/screens/RegisterScreen.tsx, e2e/manual-input.spec.ts, e2e/manual-memory.spec.ts | 実装済み（成分の独立した写し・全項目編集・来歴表示と保持。単体検証、E2E 成功（ローカル・CI）） |
| CST-01, CST-04 | #58 | DES-MAN-02, DES-UI-44 | TC-FR-ING-16-01, 02 | src/core/manualFoods.ts, src/core/manualFoods.test.ts, src/ui/screens/RegisterScreen.tsx, e2e/manual-input.spec.ts | 実装済み（明示選択した実在食品の成分だけを下書きに使用、原典の変更なし。単体検証、E2E 成功（ローカル・CI）） |
| FR-STP-01 | #61 | DES-E2E-09 | TC-FR-STP-01-02（強化） | e2e/screens.spec.ts, e2e/carryover.spec.ts | テスト実装済み（各1単位で主食変更前後の炭水化物の判定、属性用試料で不足項目の変化と保存を検査。栄養詳細の数値確認も維持。E2E 成功（ローカル・CI）） |
| FR-STP-04 | #61 | DES-E2E-09 | TC-FR-STP-01-02（強化） | e2e/screens.spec.ts, e2e/carryover.spec.ts | テスト実装済み（性別・年齢による鉄の数値変化と、ホームのビタミンA・Cの不足追加を検査。E2E 成功（ローカル・CI）） |
| FR-ING-02 | #61 | DES-UI-32、DES-E2E-09 | TC-FR-ING-02-01 | e2e/carryover.spec.ts, src/ui/screens/RegisterScreen.tsx | テスト実装済み（簡易・詳細の棚と検索、0件、絞り込み解除を卵・野菜・すべての棚で確認。IT02 の画面未検証を補う。E2E 成功（ローカル・CI）） |
| FR-ING-04 | #61 | DES-UI-33、DES-E2E-09 | TC-FR-ING-04-06 | e2e/carryover.spec.ts, src/ui/screens/RegisterScreen.tsx | テスト実装済み（野菜の未検索順、優先食材の後半と検索での非優先食材の表示。IT02 の画面未検証を補う。E2E 成功（ローカル・CI）） |
| FR-ING-06 | #61 | DES-UI-30、DES-E2E-09 | TC-FR-ING-06-21 | e2e/carryover.spec.ts, src/ui/screens/RegisterScreen.tsx | テスト実装済み（まぐろと缶詰、はくさいと漬物の別名表示・別行登録。棚は魚でまぐろ・まぐろ（缶詰）、野菜ではくさい、豆腐・納豆ではくさいの漬物の表示を検査。代表食品10252／10260、06233／06236は実装時に関数の出力で確認（自動テストではない）。IT02 の画面未検証を補う。E2E 成功（ローカル・CI）） |
| FR-ING-08 | #61 | DES-UI-35, 43、DES-E2E-09 | TC-FR-ING-08-14, 15、TC-FR-NUT-05-04 | e2e/carryover.spec.ts, src/ui/screens/RegisterScreen.tsx | テスト実装済み（名前・棚だけの登録、集計対象外の通知、空白名の拒否、成分ありの手入力。保持とフォーム操作は #56・#58 の仕様に合わせた。E2E 成功（ローカル・CI）） |
| FR-FDB-03 | #61 | DES-UI-35、DES-E2E-09 | TC-FR-FDB-03-01 | e2e/carryover.spec.ts, src/ui/screens/RegisterScreen.tsx | テスト実装済み（除外したサゴでん粉02032を手入力で補う。除外の根拠は food-selection-review-it03.md。IT02 の画面未検証を補う。E2E 成功（ローカル・CI）） |
| FR-NUT-05 | #61 | DES-UI-22, 41、DES-E2E-09 | TC-FR-NUT-05-04、TC-FR-ING-08-14 | e2e/carryover.spec.ts, src/ui/components/BalancePanel.tsx, src/ui/screens/BalanceDetailScreen.tsx | テスト実装済み（成分一部欠損・全欠損・明示ゼロ・エネルギー欠損の画面通知、充足率とカバー率。人工試料であり実在食品の成分ではない。E2E 成功（ローカル・CI）） |
| IF-02 | #61 | DES-E2E-09 | TC-IF-02-01（強化） | e2e/screens.spec.ts | テスト実装済み（モバイルのタップ登録を itemRow の名前・個数で検査。全機能の実演範囲の本人確認は計画書8章のまま。E2E 成功（ローカル・CI）） |
| QA-05 | #61 | DES-E2E-09 | TC-FR-STP-01-02、TC-IF-02-01、TC-FR-ING-02-01、TC-FR-ING-04-06、TC-FR-ING-06-21、TC-FR-ING-08-14, 15、TC-FR-FDB-03-01、TC-FR-NUT-05-04 | docs/04_test/test-spec-it02.md, docs/04_test/test-spec-it03.md, docs/traceability.md, e2e/screens.spec.ts, e2e/carryover.spec.ts | #61 の担当要求を既存の IT03 表に対応付け、旧仕様書の担当2行も更新。アプリの動作と設計の変更なし。typecheck・lint・format:check・test:coverage・build は成功（565件、core命令網羅率98.74%）。Playwright のテスト収集も成功。E2E 成功（ローカル・CI）：135件成功・1件スキップ（Claude Code とレビュアーが実行。レビュー修正後も Claude Code が実行して同じ結果） |
| NFR-03 | #62 | DES-PER-01、DES-UI-42 | TC-NFR-03-01〜03 | e2e/performance.spec.ts, playwright.config.ts, src/ui/components/SupplementSuggestions.tsx, .github/workflows/ci.yml | 計測を実装。判定と候補を分け、全値・最大値・環境・コミット・作業差分の有無・GitHub 情報・予算との差を outputPath に書き出して path 添付。CI 設定の保存先は `test-results/performance/<テスト別ディレクトリ>/performance.json` と `unchanged-judgment.json`（ローカルの --output 省略時は `test-results/<テスト別ディレクトリ>/`）。行数・CPU倍率・操作別の各回と最大値を標準出力にも表示し、性能計測手順に読み方を記載。CI は時間を記録し、不整合・計測不能は失敗。E2E 成功（ローカル・CI）。CI（run 40168004021）の artifact に performance.json と axe の JSON が残ることを確認。中位スマートフォン相当の端末条件・100ms達成は本人またはレビュアーの査閲事項（端末条件は 2026-11-02 に CPU 4 倍の模擬に決まった。E-78、#90 の行を参照） |
| NFR-04、QA-04 | #62 | DES-PER-02 | TC-NFR-04-01 | docs/04_test/performance-measurement-it03.md | 手順・記録様式を用意。Lighthouse のスコア・日時・コミット・版・設定・URL・機器を反復末の振り返りに記録する。スコア閾値なし。計測結果は本 Issue の対象外 |
| NFR-04、QA-04 | #74 | DES-PER-02 | TC-NFR-04-01 | docs/04_test/performance-measurement-it03.md, docs/04_test/lighthouse-it03/ | 記録済み（2026-10-25、Lighthouse 13.5.0 の CLI、モバイル、3 回とも 98。開発者の PC の WSL2 で、実機ではない。IT03-RETRO 2 章） |
| NFR-06 | #62 | DES-E2E-07 | TC-NFR-06-01, 02 | e2e/accessibility.spec.ts, .github/workflows/ci.yml | 全画面と新操作の展開状態で axe を実行し critical / serious 0件を必須化。軽微な違反・判定保留を含む全結果を outputPath に書き出して path 添付。CI 設定の保存先は `test-results/functional/<テスト別ディレクトリ>/axe-<状態名>.json`（ローカルの --output 省略時は `test-results/<テスト別ディレクトリ>/`）。手入力の名前・棚は対象フォーム内で検索。E2E 成功（ローカル・CI）。CI（run 40168004021）の artifact に performance.json と axe の JSON が残ることを確認 |
| IF-02〜05、QA-03 | #62 | DES-E2E-05, 07, 08、DES-UI-42, 45 | TC-NFR-06-01, 02 | e2e/accessibility.spec.ts, src/ui/screens/HomeScreen.tsx, src/ui/components/SupplementSuggestions.tsx | 新操作を Tab / Enter / Space、フォーカス、44px、横スクロールなしで両画面幅検査。一連のキーボード操作は候補登録後も候補欄が残る各10単位の4食材を使用。削除通知を取り消しボタンの説明に関連付け、画面移動では古い取り消しへフォーカスせず、候補固定開始時だけ見出しにフォーカス。E2E 成功（ローカル・CI）。全機能の実演範囲は本人の確認事項 |

## 反復 4（IT04）

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-ING-17 | #84, #85 | DES-SHP-01, 02、DES-UI-46 | TC-FR-ING-17-01, 02（単体）、TC-FR-ING-17-02〜05（E2E） | src/core/basket.ts, src/ui/screens/RegisterScreen.tsx, src/ui/screens/HomeScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx, src/ui/route.ts | 実装済み |
| FR-ING-18 | #84, #85 | DES-SHP-01, 02、DES-UI-46 | TC-FR-ING-18-01（単体）、TC-FR-ING-18-02（E2E） | src/core/basket.ts, src/ui/screens/HomeScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx | 実装済み |
| FR-NUT-07 | #84, #85 | DES-SHP-03、DES-UI-46 | TC-FR-NUT-07-01, 02（単体）、TC-FR-NUT-07-01（E2E） | src/core/basket.ts, src/core/shoppingAnalysis.ts, src/core/suggestions.ts, src/ui/App.tsx, src/ui/screens/HomeScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx | 最新と選択した買い物の分析を実装済み |
| FR-ING-19、FR-ING-20 | #84, #86 | DES-SHP-02、DES-UI-47, 48 | TC-FR-ING-19-01〜05、TC-FR-ING-20-01, 02（単体・E2E） | src/core/basket.ts, src/core/basketSession.ts, src/ui/App.tsx, src/ui/screens/HistoryScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx, src/ui/screens/BalanceDetailScreen.tsx, e2e/history.spec.ts | 実装済み |
| FR-ING-14、FR-UI-02 | #86 | DES-SHP-02、DES-UI-47, 48 | TC-FR-ING-14-06、TC-FR-ING-19-01, 03〜05（E2E） | src/ui/App.tsx, src/ui/screens/HistoryScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx, src/ui/screens/BalanceDetailScreen.tsx, e2e/history.spec.ts | 実装済み |
| NFR-06 | #86 | DES-E2E-10 | TC-NFR-06-03（E2E） | e2e/accessibility.spec.ts | 検査を実装済み |
| FR-SYS-01 | #84 | DES-STO-10, 12 | TC-FR-SYS-01-01〜04, 11, 12（単体） | src/core/storage.ts, src/core/storageRegression.test.ts, src/ui/storage.ts | 保存版 3 と旧ケースの往復を検証済み |
| NFR-12 | #84 | DES-STO-11 | TC-NFR-12-01〜28, 37, 38（単体） | src/core/storage.ts, src/core/storageRegression.test.ts, src/ui/storage.ts | 版 3 の破損・個別除外・台帳・退避を検証済み |
| NFR-13 | #84 | DES-STO-10 | TC-NFR-13-01〜15（単体） | src/core/storage.ts, src/core/storageRegression.test.ts | 版 1・2 から版 3 への移行を検証済み |
| NFR-08 | #84 | DES-SHP-01〜03, DES-STO-10〜12 | lint、TC-FR-NUT-07-01, 02 | src/core/basket.ts, src/core/storage.ts | 純粋関数として実装済み |
| FR-UI-06 | #87 | DES-COL-03 | TC-FR-UI-06-04 | src/core/balance.ts, src/core/suggestions.ts, src/ui/balanceTone.ts, src/ui/balanceTone.test.ts, src/core/balance.test.ts | 実装済み |
| NFR-07 | #87 | DES-COL-04 | TC-NFR-07-02 | src/ui/balanceTone.test.ts, e2e/balance-color.spec.ts, src/ui/App.css | 実装済み（全段階は単体検証）。src/ui/App.css は既存の CSS を検査対象に含めたもので、この PR では変更していない |
| NFR-08 | #87 | DES-COL-03 | TC-FR-UI-06-04、lint | src/core/balance.ts, src/core/suggestions.ts | 実装済み（純粋関数・入力不変） |
| FR-BAL-08 | #88 | DES-SUG-04 | TC-FR-BAL-08-01, 02 | src/core/suggestions.ts, src/core/suggestions.test.ts, e2e/supplement-suggestions.spec.ts | 実装済み（単体試験で検証。ホーム候補の E2E 試験ケースを追加） |
| FR-SYS-03 | #89, #90 | DES-DEP-01, 02、DES-PER-04 | TC-FR-SYS-03-01（E2E・公開 URL 手動確認） | vite.config.ts, playwright.config.ts, .github/workflows/ci.yml, e2e/pages.spec.ts, README.md, docs/04_test/performance-measurement-it04.md | 実装済み。公開 URL の確認を 2026-11-02 に Playwright で行い、performance-measurement-it04.md に記録した |
| NFR-14 | #26, #89, #115 | DES-UI-13、DES-DEP-01, 02、DES-RCP-01 | TC-FR-SYS-03-01、TC-FR-RCP-01-03（E2E）、査閲 | src/ui/storage.ts, src/ui/screens/ReceiptScreen.tsx, e2e/pages.spec.ts, e2e/receipt.spec.ts | 実装済み（貼り付けテキストは画面状態だけに持つ。操作中の fetch / XHR と、ページからの別オリジンへの要求を E2E で監査するケースを追加） |
| NFR-03 | #90 | DES-PER-03 | TC-NFR-03-04 | e2e/performance.spec.ts, docs/04_test/performance-measurement-it04.md | 計測コードを実装済み。2026-11-02 の開発者の PC での実測値を performance-measurement-it04.md に記録した。端末条件は本人が CPU 4 倍の模擬に決めた（E-78、SRS v0.7）。その条件で 100 行の日付変更が最大 123.3 ms になり、満たしていない。IT05 で再計算を速くする |
| NFR-04、QA-04 | #90 | DES-PER-04 | TC-NFR-04-02 | docs/04_test/performance-measurement-it04.md | 公開 URL で Lighthouse を 3 回測り（97・98・98）、performance-measurement-it04.md に記録した |
| QA-03 | #90 | DES-E2E-10、DES-PER-03 | TC-NFR-03-04、TC-FR-SYS-03-01（公開 URL 手動確認） | e2e/performance.spec.ts, docs/04_test/performance-measurement-it04.md | 買い物単位の性能 E2E と公開 URL の手動確認手順を実装済み |

## 反復 5（IT05）

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-ING-01、FR-QTY-01 | #110 | DES-QTY-03、DES-QTY-06 | TC-FR-QTY-07-03、TC-FR-ING-01-13 | src/core/basket.ts, src/core/basketIt05.test.ts | 実装済み（新しい行は 1 個、同じ食材への加算） |
| FR-QTY-05、FR-QTY-07 | #110 | DES-QTY-03〜06 | TC-FR-QTY-07-01〜03、05 | src/core/quantity.ts, src/core/analyze.ts, src/core/basket.ts, src/core/quantityIt05.test.ts, src/core/basketIt05.test.ts | core の量・換算・直接指定を実装済み。切り替えの UI は #112 |
| FR-BAL-06 | #110 | DES-QTY-06、DES-SUG-02 | TC-FR-BAL-06-09 | src/core/suggestions.ts, src/core/suggestions.test.ts | 重さの行への追加を候補の評価に反映済み |
| FR-SYS-01、NFR-13 | #110 | DES-STO-13 | TC-FR-SYS-01-13、TC-NFR-13-16 | src/core/storage.ts, src/ui/storage.ts, src/core/storageIt05.test.ts, src/ui/storage.test.ts, e2e/register-home.spec.ts | 保存版 4・旧版移行・版ごとの退避を実装済み |
| NFR-12 | #110 | DES-STO-14 | TC-NFR-12-39 | src/core/storage.ts, src/ui/components/StorageNotice.tsx, src/core/storageIt05.test.ts, src/ui/components/StorageNoticeIt05.test.ts, e2e/register-home.spec.ts | 不正な量の除外と買い物・食材の件数通知を実装済み |
| NFR-08 | #110 | DES-QTY-03〜06、DES-STO-13, 14 | lint、TC-FR-QTY-07-01〜03、TC-FR-SYS-01-13 | src/core/quantity.ts, src/core/basket.ts, src/core/storage.ts | 純粋関数として実装済み |
| FR-QTY-07、FR-QTY-08 | #112 | DES-QTY-07、DES-UI-49、DES-UI-51 | TC-FR-QTY-07-04、05、TC-FR-QTY-08-01 | src/ui/components/ItemRow.tsx, src/ui/components/SupplementSuggestions.tsx, src/ui/registerMessage.ts, src/ui/registerMessage.test.ts, src/ui/supplementPresentation.test.ts, src/ui/weightHint.ts, src/ui/weightHint.test.ts, e2e/row-quantity.spec.ts | ホーム・履歴詳細の切り替え、重さの入力、個数行の目安、通知と候補の単位の統一を実装済み |
| NFR-06、IF-05 | #112 | DES-UI-49 | TC-NFR-06-04（行の部分） | src/ui/App.css, e2e/accessibility.spec.ts | 行の操作と axe 検査を実装済み |
| FR-RCP-01 | #113 | DES-RCP-03、DES-RCP-05 | TC-FR-RCP-01-01、TC-FR-RCP-01-02 | src/core/receipt.ts, src/core/basket.ts, src/core/receipt.test.ts | 読み取りと一括登録の core を実装済み。長い行の扱いと余分なキーの除外を確認済み。画面は #115 |
| FR-RCP-02 | #113 | DES-RCP-02 | TC-FR-RCP-02-01 | src/core/receipt.ts, src/core/receipt.test.ts | 指示文の生成を実装済み。コピー画面は #115 |
| FR-RCP-03 | #113 | DES-RCP-03 | TC-FR-RCP-01-01 | src/core/receipt.ts, src/core/receipt.test.ts | 一覧にない行を分ける core を実装済み。表示は #115 |
| NFR-03 | #114 | DES-PER-05, 06、DES-UI-50、DES-PER-07 | TC-NFR-03-05 | src/ui/shoppingAnalysisCache.ts, src/ui/shoppingAnalysisCache.test.ts, src/ui/scheduleAfterPaint.ts, src/ui/scheduleAfterPaint.test.ts, src/ui/components/ItemRow.tsx, src/ui/components/ItemRow.test.tsx, src/ui/App.css, src/ui/screens/HomeScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx, src/ui/performanceDetail.ts, src/ui/App.tsx, e2e/performance.spec.ts, e2e/row-quantity.spec.ts, docs/04_test/performance-measurement-it05.md | 分析キャッシュと内訳・要約の計測を実装済み。`64a2fab` は CPU 4 倍・100 行の日付変更が最大 83.7 ms だったが、#112 取り込み後の `dff991c` は最大 135.5 ms となり NFR-03 を満たさなかった。画面外の行のレイアウト抑制と行内の重複計算削減を追加した。対策後の `a1fe77f` は機能 E2E 189 件・性能 E2E 19 件が成功し、CPU 4 倍の全条件が 100 ms 以内（日付変更の最大 79.3 ms）で NFR-03 を満たした。各対策の寄与は未切り分け。詳細は計測記録を参照 |
| FR-RCP-01〜03 | #115 | DES-RCP-01, 02, 04, 05、DES-UI-49 | TC-FR-RCP-01-03〜08、TC-FR-RCP-02-02（E2E） | src/ui/route.ts, src/ui/App.tsx, src/ui/screens/RegisterScreen.tsx, src/ui/screens/ReceiptScreen.tsx, src/ui/App.css, e2e/receipt.spec.ts | 貼り付け画面・食材名と量の確認・一括登録と通知を実装済み。単位切り替え後の焦点、要確認の案内、上限時の通知を E2E に追加済み |
| FR-RCP-01〜03 | #123 | DES-RCP-02, 03 | TC-FR-RCP-01-09、TC-FR-RCP-02-03 | src/core/receipt.ts, src/core/receipt.test.ts | 実装済み。行末の空白と `\` を除去し、空白だけの長い行を飛ばし、行中の長い空白を短時間で処理する。指示文にプレーンテキストと一覧名への置き換えを明記 |
| NFR-06 | #115 | DES-RCP-04、DES-UI-49 | TC-NFR-06-04（貼り付けの部分、E2E） | src/ui/screens/ReceiptScreen.tsx, src/ui/App.css, e2e/accessibility.spec.ts | 貼り付け画面と確認の一覧の axe・寸法の検査ケースを追加済み |
| FR-SYS-03 | #115 | DES-RCP-01 | TC-FR-SYS-03-02（公開 URL 手動確認） | docs/04_test/receipt-public-check-it05.md | 公開 URL での手動確認手順を作成済み。2026-11-03 に配信コミット 96f1efc の公開 URL で、Playwright による自動操作で手順 1〜5 を行い、記録した範囲では期待どおりだった（鶏卵の量など、確かめていない点は記録に書いた）。page の request イベントで数えた外部への要求は 0 件 |

## 反復 6（IT06）

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-ING-06、FR-ING-04 | #131 | DES-CAT-07 | TC-FR-ING-06-22〜24、TC-FR-ING-04-07 | src/core/catalog.ts, src/core/catalog.test.ts, src/data/foodDisplayNames.ts, src/data/supermarketFoods.ts, src/data/integrity.test.ts, src/core/storageIt05.test.ts, e2e/receipt.spec.ts | 実装済み。新しい食材名と順位、旧い保存行の維持を単体テストで確認 |
| FR-QTY-02、FR-QTY-08 | #131 | DES-CAT-07 | TC-FR-ING-06-23、24 | src/data/unitWeights.ts, src/data/integrity.test.ts, src/core/storageIt05.test.ts, e2e/receipt.spec.ts | 実装済み。2 食材のパック重量は概算。2026-11-05 に本人が「このままでよい」と回答（E-122） |
| FR-RCP-03、FR-RCP-04 | #131 | DES-RCP-06、07 | TC-FR-RCP-04-01〜03 | src/data/receiptAliases.ts, src/core/receipt.ts, src/core/receipt.test.ts, src/ui/screens/ReceiptScreen.tsx, e2e/receipt.spec.ts | 実装済み。完全一致の一段の言い換えと元表記の表示を単体テストで確認 |
| NFR-11 | #131 | DES-CAT-07、DES-RCP-06 | TC-FR-ING-06-23、TC-FR-RCP-04-02 | src/data/integrity.test.ts | 実装済み。表の参照先とキーの衝突を単体テストで確認 |
| NFR-03 | #133 | DES-PER-07、DES-IT06 6.1、6.3 | TC-NFR-03-06 | e2e/row-layout.spec.ts, e2e/performance.spec.ts, docs/04_test/performance-measurement-it06.md | 計測を実装済み。幅別の行の実寸・中央値を JSON 化し、性能計測外の準備を 30 秒待ちで記録。測定方法・判定規則は維持。2026-11-05 の実測中央値から内容領域の推定値を 767 px 以下 213.5 px、それ以外 113 px に変更。変更前の日付変更は最大 119.69999999925494 ms で予算超過。変更後は Claude Code がローカル WSL2 で E2E 全体を再実行し、238 件成功・1 件スキップ。CPU 4 倍の全条件・全操作が 100 ms 以内（日付変更の最大 92.09999999962747 ms）で TC-NFR-03-06 は合格、同模擬条件で NFR-03 を満たす。CI の時間超過は記録のみのため、変更前の E2E 成功は予算達成を示さない。目視確認は未実施。詳細は計測記録に記載 |
| NFR-06 | #133 | DES-PER-07、DES-IT06 6.2 | TC-NFR-06-05 | e2e/row-layout.spec.ts, docs/04_test/performance-measurement-it06.md | 調査テストを実装済み。画面外とスクロール後のテキスト・アクセシビリティ情報・ロケーター・操作を検査し JSON 化。ページ内検索の手順と影響の判断欄を計測記録に記載 |
| FR-QTY-07 | #133 | DES-UI-51 | TC-FR-QTY-07-06 | src/ui/components/ItemRow.tsx, e2e/row-quantity.spec.ts | 既存の焦点移動に通常時の「＋」と 999 個時の「−」の E2E を追加済み |
| FR-RCP-01〜04、FR-ING-06、FR-QTY-02・08 | #149 | DES-RCP-08 | TC-FR-RCP-04-04、TC-FR-ING-06-25 | docs/iterations/it07/receipt-validation.md | 手動検証を実施（2026-11-23、本人の買い物 1 回）。H-17・H-18 は未検証（言い換えに当たる行・対象の食品がなかった）。ChatGPT のコピーボタンで改行のない 1 行になり登録できない件を改善候補として記録（E-135 で次の反復の候補）。コードの変更なし |
| FR-BAL-02、FR-NUT-04、FR-STP-03 | #150 | DES-BAL-07 | TC-FR-BAL-02-08〜10 | docs/iterations/it07/carbohydrate-investigation.md | 調査を終了（2026-11-24）。本人の買い物での再計算は未実施（E-139）。本人の観察（E-137）と例による参考計算を記録し、肉・卵の割合が大きいと不足になることを例の計算で確かめた（本人の入力では未確認）。本人は直さないと判断（E-138）。コードの変更なし |
| FR-RCP-01・02・05 | #159 | DES-RCP-02、DES-RCP-09 | TC-FR-RCP-02-01、TC-FR-RCP-05-01〜03 | src/core/receipt.ts, src/ui/screens/ReceiptScreen.tsx, src/core/receipt.test.ts, e2e/receipt.spec.ts | 実装済み |
| FR-BAL-09 | #161 | DES-BAL-08 | TC-FR-BAL-09-01、02 | src/core/analyze.ts, src/ui/components/BalancePanel.tsx, src/core/analyze.test.ts, e2e/balance-notice.spec.ts | 実装済み |
| FR-RCP-01・06 | #160 | DES-RCP-10 | TC-FR-RCP-06-01〜03 | src/core/receipt.ts, src/core/receipt.test.ts, src/ui/screens/ReceiptScreen.tsx, e2e/receipt.spec.ts | 実装済み。ml の概算係数は本人の査閲が必要 |
| FR-UI-10 | #162 | DES-UI-52 | TC-FR-UI-10-01〜03、TC-NFR-03-07 | src/ui/components/ItemRow.tsx, src/ui/App.css, src/ui/screens/HomeScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx, e2e/compact-row.spec.ts, e2e/history.spec.ts, e2e/accessibility.spec.ts, e2e/row-quantity.spec.ts, e2e/undo-delete.spec.ts, e2e/row-layout.spec.ts, e2e/performance.spec.ts, docs/04_test/performance-measurement-it08.md | 実装済み。結果は performance-measurement-it08.md |
| FR-RCP-05 | #175 | DES-RCP-11 | TC-FR-RCP-05-04〜06 | src/core/receipt.ts, src/core/receipt.test.ts, e2e/receipt.spec.ts | 実装済み |
| FR-UI-03・10、IF-03・05、NFR-02 | #176 | DES-UI-53 | TC-FR-UI-10-02〜05 | src/ui/itemNames.ts, src/ui/itemNames.test.ts, src/ui/components/ItemRow.tsx, src/ui/App.css, src/ui/screens/HomeScreen.tsx, src/ui/screens/HistoryDetailScreen.tsx, e2e/compact-row.spec.ts | 実装済み |
| NFR-03 | #177 | DES-PER-08 | TC-NFR-03-08 | e2e/performance.spec.ts, docs/04_test/performance-measurement-it09.md | 計測済み。各操作 5 回 × 3 組の最大はすべて 100 ms 以下。全生値と条件は計測記録を参照 |

## 反復 10（IT10）

| 要求 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| NFR-09 | #188 | DES-DEV-05 | TC-NFR-09-01 | vite.config.ts, docs/04_test/coverage-check-it10-188.md | 検査済み。core 実装 13 ファイルに対象漏れ・対象外ファイルの混入なし。命令網羅率 97.47%（733 / 752）、80% 閾値を満たし、コマンドは終了コード 0 |
| QA-02 | #188 | DES-DEV-05 | TC-NFR-09-01 | vite.config.ts, .github/workflows/ci.yml, docs/04_test/coverage-check-it10-188.md | ローカルの Vitest 網羅率検査で閾値と終了結果を照合済み。CI の実行結果は未確認 |
| FR-UI-03、IF-03・05、NFR-06 | #187 | DES-UI-54 | TC-FR-UI-03-01・02、TC-NFR-06-06 | e2e/offscreen-check.spec.ts, docs/04_test/offscreen-check-it10-187.md | 自動検査を実装済み。前回は 2026-12-01 16:23 JST にメインが基点 `4f95c45` に未コミット変更のある版で実行し、mobile・desktop の 6 件成功。ただし REV-097 で不足した検査条件が判明し、今回修正した。修正後の E2E も 6 件成功（メインが実行）。実際の検索バー・読み上げ・知覚上の跳ねは未確認 |
| FR-RCP-04、QA-09 | #189 | DES-RCP-12 | TC-FR-RCP-04-05〜07 | src/data/receiptAliases.ts, src/data/integrity.test.ts, src/core/receipt.test.ts, e2e/receipt.spec.ts, docs/04_test/receipt-alias-candidates-it10-189.md | 実装済み。登録可能な表示名 188 件を起点に採否を記録し、採用キーの参照先・正規化・直接一致・未一致を単体テストで確認。メイン（Claude Code）は REV-096 の指摘前の初版 worktree で `npx playwright test e2e/receipt.spec.ts --workers=1` を実行し 28 件成功（2026-12-01 16:13 JST ごろ）。レビュアーは実行記録を独立に確認していない。修正（`f01f519`）後、メインはポートが使用中でローカル E2E を再実行できず、そのまま進めた。PR #193 の CI の全件 E2E（run 46599194477）とマージ後の main の push の CI の e2e（run 46601562097）は成功。全行について本人が「このままでよい」と回答（E-166）。実際に全行を読んだかは未確認 |
| NFR-03 | #190 | DES-PER-09 | TC-NFR-03-09 | e2e/performance.spec.ts（環境変数 PERF_OPERATIONS で操作を絞る）, docs/04_test/performance-measurement-it10.md | 計測済み。基点 `2a29185`（未コミット差分は e2e のみ、アプリの変更なし）で別履歴 100 件の 3 組の最大が 82・77.4・80 ms と 100 ms 以下。0 件 1 組も 78 ms。主因は日付変更で別の買い物の 100 行を描画する約 37〜47 ms（コードからの判断）。電源条件は計測中は未確認、計器の有無・入れ替わりの有無の比較は未実施、CPU 4 倍は模擬 |
| QA-01 | #191 | DES-DEV-06 | TC-QA-01-04 | docs/04_test/ci-check-it10-191.md | 照合済み。#192〜#195 のマージコミットの main の push の run（46598258300、46601562097、46606429883、46612972419）で check・e2e・deploy が成功。公開 URL は 200。配信物の版の照合と公開 URL での操作は未確認 |

## 反復 11（IT11）

| 要求・成果物 | Issue | 設計 | テストケース | 実装 | 状態 |
|---|---|---|---|---|---|
| FR-RCP-04、QA-09 | #206 | DES-RCP-13 | TC-FR-RCP-04-08・09 | src/data/receiptAliases.ts, src/data/integrity.test.ts, src/core/receipt.test.ts, e2e/receipt.spec.ts, docs/04_test/receipt-alias-candidates-it11-206.md | 実装済み。3 候補の資料・採否・衝突と、直接一致・一段の言い換え・元表記を単体テストで確認。E2E は追加済み。メイン（Claude Code）が e2e/receipt.spec.ts をローカルで実行し 30 件成功（2026-12-07。レビュアーは実行記録を独立には確かめていない）。採否は本人の査閲対象 |
| IT11-PLAN 1・3.1 章の文書成果物（SRS の要求なし） | #205 | DES-DEV-07 | TC-IT11-DOC-01 | docs/architecture.md | 3 種の図を作成。REV-105 の指摘を修正し、再レビュー待ち |
