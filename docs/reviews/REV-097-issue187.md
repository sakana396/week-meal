# レビュー記録 REV-097: Issue #187（PR #194）画面外の行・ページ内検索・読み上げ情報の自動検査

- 対象: PR #194、コミット `e70413c`・`a02bcbf`（main の取り込み）（`git diff origin/main...HEAD`、5 ファイル）
- 日付: 2026-12-01
- 作成者: Codex（実装）、Claude Code（メイン、E2E の実行・コミット）
- レビュアー: Claude Code のサブエージェント（Opus）
- 結果: 承認（再レビュー）
- 備考: 要求・企画文書と運用ルールの変更はなく、自動マージの条件 3 は対象外。アプリのコードの変更はない。

## 指摘と対応

| # | 重大度 | 箇所 | 指摘 | 対応 |
|---|---|---|---|---|
| 1 | 要修正 | `e2e/offscreen-check.spec.ts` TC-FR-UI-03-02 | `available` を `!!selection && !!range` で決めているため、`window.find()` が使えても対象名が**見つからなかった**とき（`removeAllRanges()` 後に範囲が 0 件）も `available: false` になり、テストは失敗せずスキップされる。DES-UI-54 は「見つからない場合」を直す対象としており、「API が使えない」こととは別に扱う必要がある。画面外行が検索できなくなる退行を、まさにこのテストが見逃す。`window.find` と `getSelection` の可用性は対象名の検索結果と切り離して判定し（例: 画面内に確実にある既知の文字列で先に試す）、対象名が見つからない・範囲が取れない場合は失敗にすること || 231368c で、`window.find` と `getSelection` の有無だけで可用性を判定し、使えるときは `available: true` として `found`・`rangeCount > 0`・選択文字列・行 ID・`inTarget` を検査するよう変更。未発見は失敗になる。解消 |
| 2 | 要修正 | 同 TC-NFR-06-06、`offscreen-check-it10-187.md` の表 | 「画面内の一意名」に当たる `offscreen-0` は、検査開始時（`scrollTo(0, 0)` 後）に画面内にない。本レビューの再実行の `aria-it10.json` では mobile・desktop とも `offscreen-0` の「開く前」が `inViewport: false`（`skipped: false`）だった。画面内にあったのは同名行の `offscreen-50` だけで、画面内の一意名と画面外の一意名の比較は行われていない。テストは `inViewport` を記録するだけで検査していないため、記録の「画面内・画面外の一意名…について検査」は事実と合わない。先に 1 行目を画面内へ寄せて `inViewport: true`・`skipped: false` を検査し、画面外として扱う行（`offscreen-49`・`offscreen-99`）は `skipped: true` を検査すること。記録の表現も実際の状態に合わせること || 231368c で、1・51 行目を `scrollIntoViewIfNeeded()` で画面内へ寄せて `inViewport: true`・`skipped: false`、50・100 行目は `inViewport: false`・`skipped: true` を検査。解消 |
| 3 | 要修正 | 同 TC-NFR-06-06 | 「比較」が `toContain(name)` だけで、スクロール前後・詳細の開閉前後の `ariaSnapshot()` の一致を検査していない。検査記録は「スクロール前後と詳細を閉じた前後の `ariaSnapshot()` は一致し」と書くが、テストはこれを確かめておらず、記録は転記時の目視に依る。また `offscreen-99` の開く前の検査（名前を含む、開くボタン 1 件、増やすボタン 0 件）は、行の中身が ARIA から欠けても通る。`before.snapshot` と `afterScroll`・`collapsed` の一致（または `100 g`・個数の組など行ごとの情報の存在）を `expect` で検査すること || 231368c で、スクロール後と閉じた後のスナップショットを開く前と `toBe` で比較し、100 行目は開く前の開くボタン・名前・`100 g`、開いた後の `[expanded]`・重さの `textbox` を検査。解消 |
| 4 | 要修正 | `docs/04_test/offscreen-check-it10-187.md`「修正後の観測値」 | 「100 行目は `100 g` と重さの入力…がスナップショットに現れた」とあるが、閉じた状態の 100 行目のスナップショットは `button`（詳細を開く）と `text: 100 g` だけで、重さの `textbox` は詳細を開いた後にだけ現れる。開閉の状態ごとに書き分けること（QA-09） || 231368c で、閉じた状態は `text: 100 g` だけで `textbox` は開いた後にだけ現れると書き直し、前回の 1 行目が画面内でなかったことも明記。解消 |
| 5 | 推奨 | 同 TC-FR-UI-03-01 | 往路と復路の同じ停止位置の `scrollTop`・可視行の一致、`scrollHeight` の不変は記録だけで検査していない（今回の値はすべて一致）。跳ねの兆候として検査に加えるとよい。また往復は `scrollIntoView` による 5 箇所への移動で、連続したスクロール中の位置は観測していない。検査記録の未確認の範囲にその旨を書くとよい || 231368c で、往路・復路の `scrollTop`・可視行の一致と全停止位置の `scrollHeight` の不変を検査に追加し、`scrollIntoView()` による移動で連続スクロール中は観測していないと記録。解消 |
| 6 | 推奨 | 同 TC-NFR-06-06、検査記録 | `ariaSnapshot()`・`getByRole` は Playwright が DOM から計算するもので、Chromium のアクセシビリティツリーそのものではない。描画省略中の行がブラウザーのツリーにどう出るかは直接観測していないことを、未確認の範囲に書き添えるとよい || 231368c で、Playwright が DOM から計算する値で Chromium のアクセシビリティツリーは直接観測していないと記録。解消 |
| 7 | 推奨 | `docs/04_test/test-spec-it10.md` | 3 ケースの行に結果を追記したが、版（0.2）と変更履歴は更新されていない。また「未コミット版 `4f95c45`」は「基点 `4f95c45` に未コミット変更あり」の意味なので、検査記録と同じ書き方にするとよい || 231368c で、版 0.3 と変更履歴を追加し、「基点 `4f95c45` に未コミット変更あり」に統一。解消（README の版の表記は指摘 8） |
| 8 | 要修正 | `docs/04_test/offscreen-check-it10-187.md`、`docs/04_test/test-spec-it10.md`、`docs/README.md`（231368c で新たに発生） | 修正後の E2E の結果が文書の中で食い違っている。検査記録は冒頭の状態の行で「REV-097 対応後の E2E は…6 件成功（スキップ 0）」と書く一方、表の「現在の結果」の 3 行は「修正後の E2E 未実行」、末尾の切り分けの段落も「今回の修正後は未実行」のまま。テスト仕様書も、版の行と変更履歴は「修正後の E2E 6 件成功」なのに、3 ケースの行は「修正後の E2E 未実行」。古い記述を実行後の結果に揃えること。あわせて、「対象の版」の行（基点 `4f95c45`、JSON の時刻 16:22）が前回の実行のものであることを明記するか、修正後の版を書くこと。README のテスト仕様書（反復 10）の行も「v0.1 骨組み」のままなので、v0.3 に合わせること || c09fffc で、検査記録の表の「現在の結果」と末尾の段落、テスト仕様書の 3 ケースの行を「修正後の E2E 成功（6 件）」にそろえ、「対象の版」の行を初回（基点 `4f95c45` に未コミット変更）と REV-097 対応後（`231368c`）に書き分けた。README のテスト仕様書（反復 10）の行も v0.3 にした。「未実行」の記述は残っていない。解消 |

## 確かめたこと

- DES-UI-54・TC-FR-UI-03-01・02・TC-NFR-06-06 と実装を照合した。100 行の固定試料（同名の豚肉 2 行、一意名の 100 行目）、360 px・1280 px、停止位置ごとの `scrollTop`・`scrollHeight`・可視行・横のはみ出し・画像の保存、44 × 44 CSS px の検査、`window.find()` の選択範囲が対象行の中にあるかの検査、`getByRole` による同名行の識別・開閉状態・単位と削除の識別、axe の critical・serious の検査は設計どおり実装されている。DOM の `getByText` や `textContent` の一致で検索を代用していない。
- 初回の失敗の直し方: スクロールは画面位置ではなく対象行を中央へ寄せる方式に変え、`visibleRows.length > 0` と対象行が可視行に含まれることの検査を**追加**している。検索は 100 行目を重さで登録し、`BalancePanel` の「1 つ 100g の概算」の案内文に対象名が出ないようにしたもので、`selectedRowId`・`inTarget` の期待値は緩めていない。どちらも期待値を緩めて通したものではないと判断した。ただし指摘 1 のスキップの経路は残っている。
- `window.find()` が Chromium で実際に実行されたこと: 本レビューで `a02bcbf`（作業ツリーの変更なし）を `npm run build` 後に `npx playwright test e2e/offscreen-check.spec.ts --workers=1` で 1 回実行し、6 件成功（1.3m、スキップ 0 件）。Chromium 156.0.8078.4。`find-it10.json` は mobile・desktop とも `available: true`、`found: true`、`beforeSkipped: true`、`selectedText` は対象名、`selectedRowId: offscreen-99`、`inTarget: true`、`conclusion: "window.find の代替検査のみ確認"` だった。
- 検査記録の数値: 本レビューの再実行の JSON と照合し、スクロールの表（mobile の `scrollTop` 1372・5292・9053・5292・1372、`scrollHeight` 9793、可視行 1〜6・45〜55・92〜100、desktop の 957・4877・8554・4877・957、9354、91〜100）、各停止位置の 2 回の値の一致、検索前後の `y`（mobile 9626.765625 → 573.765625、desktop 9242.3125 → 688.3125）と `scrollTop` はすべて一致した。ARIA のスクロール前後・開く前と閉じた後のスナップショットの一致、axe の critical・serious が各 0 件であることも再実行で一致した（ただし指摘 2〜4）。
- 実際の検索バーの件数・強調表示・移動、スクリーンリーダーの読み上げ、知覚上の跳ねは、検査記録・テスト仕様書・トレーサビリティ・README・PR の説明のいずれでも未確認と書かれている。
- 既存のテストの削除・変更はない。`any` は使っておらず、計測用の関数に DES-UI-54 のコメント、テスト名の先頭に TC ID がある。
- `docs/traceability.md` と `docs/README.md` の #187 の行、テスト仕様書の 3 ケースの記述は、検査記録の ID・ファイル名・結果と一致する（指摘 7 を除く）。
- `npm run typecheck`、`npm run lint`、`npm run format:check` は成功した。`npm run test:coverage` は実行していない。PR の CI はレビュー時点で check が成功、e2e は実行中で、結果は確認していない。

## 再レビュー

- 対象: 修正コミット `231368c13d45e7e77ebc504cbd8c885a87275fd6`（`git show 231368c`、5 ファイル）
- 日付: 2026-12-01
- レビュアー: Claude Code のサブエージェント（Opus。初回と同じ）
- 結果: 修正が必要。指摘 1〜7 は解消。文書の結果の食い違い（指摘 8）が新たに見つかった。テストのコードには新しい指摘はない。
- 指摘 1: 未発見のときは `found` と `rangeCount > 0` の検査で失敗し、スキップは `window.find` か `getSelection` がないときだけになった。ほかの経路で常に通る分岐は見当たらない。
- 指摘 2・3: 画面内外の状態を `inViewport` と `skipped` の両方で検査し、スクロール前後と閉じた後の `ariaSnapshot()` の完全一致と、100 行目の行ごとの情報を検査している。期待値は前回より強くなっており、既存の検査を緩めた箇所はない。
- 指摘 5: 往路・復路の一致と `scrollHeight` の不変の検査を追加した。添字（`index === 3` は 50 行目の往路、`index === 4` は 1 行目の往路）が正しいことを確かめた。
- 本レビューで `231368c`（作業ツリーの変更は未追跡の本記録だけ）を、ポート 4173 の空きを確かめて `npm run build` 後に `npx playwright test e2e/offscreen-check.spec.ts --workers=1` で 1 回実行し、6 件成功（1.1m、スキップ 0）。JSON の値は次のとおり。
  - `find-it10.json` は mobile・desktop とも `available: true`、`found: true`、`rangeCount: 1`、`selectedRowId: offscreen-99`、`inTarget: true`、`beforeSkipped: true`。
  - スクロールの `scrollTop`・`scrollHeight` は前回の表と同じだった（mobile 1372・5292・9053・5292・1372 / 9793、desktop 957・4877・8554・4877・957 / 9354）。
  - ARIA の開く前は両画面幅とも 1 行目 `inViewport: true`・`skipped: false`、50 行目 `false`・`true`、51 行目 `true`・`false`、100 行目 `false`・`true`。axe の critical・serious は 5 検査とも 0 件。
- `npm run typecheck`、`npm run lint`、`npm run format:check` は成功した。`npm run test:coverage` と CI は確認していない。

### 再レビュー（2 回目）

- 対象: 修正コミット `c09fffc0ea99352d4d0d73dd7c2a233f7a64dad6`（`git show c09fffc`、文書 3 ファイル）
- 日付: 2026-12-01
- レビュアー: Claude Code のサブエージェント（Opus。初回と同じ）
- 結果: 承認。指摘 8 は解消し、新しい要修正の指摘はない。
- 指摘 8: 検査記録・テスト仕様書・README・トレーサビリティの #187 の結果は、すべて「修正後の E2E 6 件成功」にそろった。`offscreen-check-it10-187.md`・`test-spec-it10.md`・`README.md`・`traceability.md` に「修正後の E2E 未実行」の記述は残っていない。対象の版の書き分けは、本レビューの 1 回目の再レビューの実行（`231368c` のコミット後）と合う。
- 備考（マージ前にメインが行うこと）: 本ブランチは main の #193（Issue #189）を取り込んでいない。`git merge-tree` で確かめると、`docs/traceability.md` が衝突し、`docs/04_test/test-spec-it10.md` は自動で結合できる。README の「v0.3（#187・#188・#189 を反映）」は、本ブランチ単体ではまだ正しくない。本ブランチのテスト仕様書には、#189 の最終の行（「Issue #189 の試料と結果」の節など）がないため。main を取り込んだ後に正しくなる。取り込みの際は、トレーサビリティの #187 と #189 の両方の行を残すこと。また、`gh pr diff 194` に #187 の変更だけがあることを確かめること。衝突の解消が両方の行を残すだけなら、再レビューは不要と判断する。
- E2E は指示に従い今回は実行していない（1 回目の再レビューで `231368c` の 6 件成功を確認済みで、c09fffc は文書だけの変更）。`npx prettier --check` で変更した文書の書式を確かめた。


### 再レビュー（3 回目）

- 対象: main の取り込み `9daf2c0`、CI の失敗への修正コミット `391847f49d6276d7be1091f7edb185d9cc2977f2`（`e2e/offscreen-check.spec.ts` のみ）
- 日付: 2026-12-01
- レビュアー: Claude Code のサブエージェント（Opus。初回と同じ）
- 結果: 承認。新しい要修正の指摘はない。
- 背景: PR の CI（run 46601771242）で、mobile の TC-NFR-06-06 が 1 回失敗した。画面内へ寄せた直後の行が `skipped: true` と判定された。
- 修正が期待値を弱めていないか:
  - 追加したのは、`scrollIntoViewIfNeeded()` の後に 2 フレーム待つ処理と、`expect.poll` で `firstElementChild.checkVisibility({ contentVisibilityAuto: true })` が真になるまで待つ処理である。待つ対象は 1・51 行目（画面内へ寄せる行）だけ。
  - `expect.poll` は条件が満たされなければ既定の時間（Playwright の expect の既定 5 秒。設定での変更はない）で失敗する。`?? false` により、子要素がないときも失敗する。このため、画面内の行が描画されないままになる退行は、この待ちの段階で失敗として検出される。
  - その後の `inViewport: true`・`skipped: false` の検査（`expect(before.skipped).toBe(false)` など）も、変えずに残っている。
  - 画面外の行（50・100 行目）の `inViewport: false`・`skipped: true` の検査と、ARIA・axe の検査は変わっていない。
  - `content-visibility: auto` の描画の判定は、スクロール後のレンダリングの機会に更新される。描画の反映を待つのは仕様に沿った待ちであり、期待値を緩めたものではないと判断した。
  - 限界: 5 秒以内に遅れて描画される場合は通る。描画までの遅れ（知覚上の跳ね）はこのテストの対象外で、検査記録でも未確認としている。
- main の取り込み:
  - `git diff origin/main...HEAD` は #187 の変更（検査記録、test-spec、README、REV-097、traceability の 1 行、E2E）だけで、#189 の変更を含まない。
  - `docs/traceability.md` には #187 と #189 の行が両方ある。
  - README の「v0.3（#187・#188・#189 を反映）」は、取り込み後の test-spec と合う。
- 推奨（マージを止めない）: CI で 1 回失敗したことと、その原因・直し方を、検査記録 `offscreen-check-it10-187.md` の「前回の失敗と切り分け」に追記するとよい（QA-09 の失敗の記録として）。
- 本レビューの実行:
  - ポート 4173 の空きを確かめ、`391847f` で `npm run build` 後に `npx playwright test e2e/offscreen-check.spec.ts --workers=1` を 1 回実行し、6 件成功（1.1m、スキップ 0）。
  - `aria-it10.json` の「開く前」は両画面幅とも 1 行目 `inViewport: true`・`skipped: false`、50 行目 `false`・`true`、51 行目 `true`・`false`、100 行目 `false`・`true`。
  - `npm run typecheck`、`npm run lint`、`npm run format:check` は成功した。
  - レビュー時点で、新しい CI の run 46602864435 は実行中で、結果は確認していない。
