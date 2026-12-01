# IT10 画面外の行の自動検査記録（Issue #187）

- 対象: FR-UI-03、IF-03・05、NFR-06 / DES-UI-54
- 記録日: 2026-12-01
- 状態: REV-097 対応後の E2E は、メイン（Claude Code）が 2026-12-01 16:45 JST ごろ基点 `a02bcbf` に未コミット変更のある版で `npm run build` 後に `npx playwright test e2e/offscreen-check.spec.ts --workers=1` を実行し、mobile・desktop の 6 件成功（スキップ 0）。`window.find()` は両方で available・found・`selectedRowId: offscreen-99`・inTarget が真。実際の検索バー・読み上げ・知覚上の跳ねは未確認
- 前回の実行: メイン（Claude Code）が 2026-12-01 16:23 JST に `npm run build` 後、`npx playwright test e2e/offscreen-check.spec.ts --workers=1` を実行。今回の修正前の版で 6 passed（1.1m）
- 対象の版: 初回（REV-097 前）は基点 `4f95c4510c65da9fb7bda811fdec9a6d6668d736` に未コミット変更あり、JSON の時刻は下記。REV-097 対応後はコミット `231368c`（メインの実行は未コミット状態、再レビュアーの実行はコミット後）。Linux x64、Chromium 156.0.8078.4。JSON の記録時刻は 2026-12-01 16:22:19〜16:22:51 JST

## 試料と実行手順

`e2e/offscreen-check.spec.ts` は固定の買い物 1 件、食材 100 行を保存してホームを開く。1〜49 行と 52〜99 行は番号付きの負荷試料、50・51 行は同名の豚肉（ロース・ばら）、100 行目は一意名「画面外の検索確認用にんじん」。100 行目だけ 100 g、他は 1 個。100 行目を重さで保存し、概算の案内文に検索対象名が重複しないようにする。既存食品の食品番号を使うが、番号付きの表示名は検査用の人工試料であり、食品の成分値や目安重量の出典を示すものではない。

```sh
npx playwright test e2e/offscreen-check.spec.ts --workers=1
```

Playwright の `mobile` は 360 × 740 px、`desktop` は 1280 × 800 px。両方とも Chromium を使う。成果物は各テストの `testInfo.outputPath` 以下に保存し、テストへ添付する。既定の保存先は `test-results/<テスト別ディレクトリ>/`。テストは失敗時にも取得済みの JSON を添付する。

| ケース | 実装した検査と証拠 | 現在の結果 |
| --- | --- | --- |
| TC-FR-UI-03-01 | 一覧の 1・50・100・50・1 行目を画面中央へ寄せて往復。各停止位置で `scrollTop`、`scrollHeight`、可視行、横方向のはみ出しを 2 回採り、画像を保存。同じ停止位置の往路・復路で `scrollTop` と可視行が一致し、全停止位置で `scrollHeight` が不変であることを検査。画面内ボタンの 44 × 44 CSS px も検査。`scroll-it10.json`、`scroll-*.png` | 修正後の E2E 成功（メインが実行、6 件成功。再レビューでも 6 件成功） |
| TC-FR-UI-03-02 | 100 行目が描画省略中であることを確認し、`window.find()` と `getSelection()` の可用性を検索結果と別に判定。API が使える場合は発見・選択範囲・選択文字列・選択した行 ID と検索前後の矩形を検査し、未発見・範囲なし・対象行外は失敗にする。API が使えない場合だけ代替検査も未確認としてスキップ。`find-it10.json` | 修正後の E2E 成功（メインが実行、6 件成功。再レビューでも 6 件成功） |
| TC-NFR-06-06 | 1 行目を画面内へ寄せて一意名の画面内状態を確認し、50・100 行目の画面外状態と 51 行目の画面内状態を検査。スクロール前後と開閉前後の `ariaSnapshot()` の一致または期待する差分、`getByRole` による操作名・開閉状態・削除と単位の識別、axe の critical・serious を検査。`aria-it10.json` | 修正後の E2E 成功（メインが実行、6 件成功。再レビューでも 6 件成功） |

### 前回の観測値（REV-097 対応前）

スクロールの対象行は 1・50・100・50・1 行目の順。可視行は JSON の `offscreen-*` を 1 始まりの行番号に直して記す。各位置で 2 回採った `scrollTop`・`scrollHeight`・可視行・横方向のはみ出しは、両画面幅の全 5 停止位置でそれぞれ一致した。

| 画面幅 | 対象行 | `scrollTop`（px） | `scrollHeight`（px） | 可視行（1 始まり） |
| --- | --- | ---: | ---: | --- |
| mobile（360 × 740） | 1 | 1372 | 9793 | 1〜6 |
| mobile | 50 | 5292 | 9793 | 45〜55 |
| mobile | 100 | 9053 | 9793 | 92〜100 |
| mobile | 50（復路） | 5292 | 9793 | 45〜55 |
| mobile | 1（復路） | 1372 | 9793 | 1〜6 |
| desktop（1280 × 800） | 1 | 957 | 9354 | 1〜6 |
| desktop | 50 | 4877 | 9354 | 45〜55 |
| desktop | 100 | 8554 | 9354 | 91〜100 |
| desktop | 50（復路） | 4877 | 9354 | 45〜55 |
| desktop | 1（復路） | 957 | 9354 | 1〜6 |

`window.find()` は両画面幅で利用可能で、対象名「画面外の検索確認用にんじん」を発見した。検索前の 100 行目は描画省略中（`beforeSkipped: true`）。選択文字列は対象名と一致し、`selectedRowId: offscreen-99`、`inTarget: true`。mobile は検索前後の行の `y` が 9626.765625 → 573.765625 px、`scrollTop: 9053`。desktop は 9242.3125 → 688.3125 px、`scrollTop: 8554`。これは Chromium の `window.find()` による代替検査の結果であり、実際の検索バーの確認ではない。

ARIA は両画面幅で 1・50・51・100 行目を記録した。ただし 1 行目は検査開始時に画面内になく、`inViewport: false`・`skipped: false` だったため、前回の記録だけでは画面内の一意名の検査になっていない。50・51 行目は同じ「豚肉」でも部位を含む別の操作名で識別できた。100 行目の閉じた状態のスナップショットには名前・開く操作・`text: 100 g` があり、重さの `textbox` は詳細を開いた後にだけ現れた。他の対象行には個数と増減操作が現れた。各行のスクロール前後と詳細を閉じた前後の `ariaSnapshot()` は前回の JSON 上で一致したが、その一致をテストは検査していなかった。開いた後は詳細ボタンの `[expanded]`、単位、削除操作が現れた。`getByRole` の対象操作は各行で 1 件。axe の critical・serious は、詳細を開いた 4 行と閉じた状態の計 5 検査で、mobile・desktop とも各 0 件。

前回の数値と合否は実行時に保存された mobile・desktop の `scroll-it10.json`、`find-it10.json`、`aria-it10.json` と、メインから伝えられた Playwright の実行結果に基づく。一時 JSON は転記後に削除した。REV-097 対応後の合否は冒頭の状態の行のとおり（6 件成功）。往復は `scrollIntoView()` による 5 箇所への移動であり、連続スクロール中の位置は観測していない。`ariaSnapshot()` と `getByRole` は Playwright が DOM から計算する値で、Chromium のアクセシビリティツリーそのものを直接観測していない。実際の検索バー、スクリーンリーダーの読み上げ、知覚上の跳ねも未確認。

## 前回の失敗と切り分け

2026-12-01 にメインが `npm run build` 後に `npx playwright test e2e/offscreen-check.spec.ts --workers=1` を実行した。TC-FR-UI-03-01 と TC-FR-UI-03-02 は mobile・desktop とも失敗し、TC-NFR-06-06 は成功した。保存された mobile の JSON では、スクロールの最初の停止位置は `scrollTop: 0`、可視行は 0 件、検索対象の検索前は `y: 9626.765625`、検索後は `y: 8918.765625`、`scrollTop: 708`、選択文字列は対象名と一致したが `inTarget: false` だった。

ホームの行一覧は判定結果などの下にあり、最初の `scrollTop: 0` で画面内に行がない。検索対象の人工名は個数登録時に「1 つ 100g の概算」の案内文にも表示され、`window.find()` が先にその案内文を選ぶ。どちらも試料と検査位置の取り方に起因するため、試料と E2E を修正した。その版の E2E は 6 件成功した。REV-097 の指摘に対応した修正後も 6 件成功した（冒頭の状態の行）。アプリ側の変更はしていない。

PR #194 の CI（run 46601771242）で、mobile の TC-NFR-06-06 が 1 回失敗した。画面内へ寄せた直後の行（1 行目または 51 行目）が、まだ描画省略中（`skipped: true`）と判定された。描画の更新を待たずに判定していたためとみて、2 フレーム待ったうえで `checkVisibility({contentVisibilityAuto: true})` が真になるまで `expect.poll`（既定の 5 秒）で待つようにした（391847f）。期待値は変えていない。修正後、ローカルで `--repeat-each=3` の 18 件成功。
