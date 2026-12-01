# IT10 main マージ後の CI・配信の照合記録（Issue #191）

- テストケース: TC-QA-01-04
- 対象: QA-01 / DES-DEV-06
- 照合日時: 2026-12-01 18:20 JST ごろ
- 照合した人: メイン（Claude Code）。`gh pr view`（マージコミット、PR の run）と `gh run list --branch main --event push --commit <SHA>`、`gh run view <run> --json jobs` で確かめた

## 照合の結果

IT10 の実装 Issue A〜D の PR ごとに、マージコミットの SHA と、その SHA への main の push で起きた CI の run を照合した。PR の run（`pull_request`）とは区別している。時刻は GitHub の記録（UTC）を JST に直した。

| Issue | PR | マージコミット | main の push の run | run の作成 | check | e2e | deploy | 参考: PR の run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| #188（B） | #192 | `9433a42` | 46598258300 | 16:25 | success | success | success | 46596728941 |
| #189（D） | #193 | `58a5956` | 46601562097 | 16:49 | success | success | success | 46599194477 |
| #187（A） | #194 | `2a29185` | 46606429883 | 17:23 | success | success | success | 46604401031 |
| #190（C） | #195 | `7d3d7ba` | 46612972419 | 18:05 | success | success | success | 46610871864 |

4 件とも、main の push の run で check・e2e・deploy が成功した。失敗・再実行はない。最後の deploy（run 46612972419）は 18:17 に完了した。

## 公開 URL

最後の deploy の完了後（18:18 JST ごろ）、`curl` で https://sakana396.github.io/week-meal/ の HTTP 状態を取得し、200 を確かめた。

## 配信の記録

`gh api repos/sakana396/week-meal/deployments` で、環境 `github-pages` の配信を確かめた（18:21 JST ごろ。コミット 344c6eb の作成の直前）。最新の配信（id 8191242419）は `7d3d7ba` を対象とし、状態は 18:17 JST に success。その前の `2a29185`・`58a5956`・`9433a42` の配信は、上の各 run の deploy に対応する。

## 検査記録の整理

IT10 の検査・計測の記録（#187 の画面外の行の検査、#188 の網羅率、#189 の言い換えの採否、#190 の日付変更の計測、本記録）は、すべて `docs/README.md` の文書一覧からたどれるようにした（#189 の採否記録の行を本 Issue で足した）。記録の中身は各 Issue のレビュー（REV-095〜098）で確かめたもので、本 Issue では書き換えていない。

## 未確認の範囲

- 配信物の中身が `7d3d7ba` のビルドと一致すること（GitHub の配信記録は `7d3d7ba` の success を示すが、配信されたファイルの中身は照合していない）
- 公開 URL での画面の操作（本人の試用も含めて、IT10 では行わない。E-163）
- PR の run の結果は参考に載せただけで、main の成功の根拠にはしていない
