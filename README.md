# PHQ-9 在线问卷

静态页面，部署在 GitHub Pages。答卷提交到 Supabase 表 `phq9_responses`。

- `index.html`：页面
- `phq9.js`：题目、计分、分段、提交（页面和测试共用）
- `tests/`：`npm test`

## 数据
- 每份答卷一行：`created_at`、`answers`（9 个 0–3 的整数）、`total`、`difficulty`（选填）。
- 不收集任何身份信息。
- 页面里的 publishable key 是公开的。表开了 RLS，匿名角色只能 insert，不能 select；数据库约束会校验每题分数范围和总分。
- 在 Supabase 后台 Table Editor → `phq9_responses` 查看，可导出 CSV。

## 分段
0–4 无或极轻，5–9 轻度，10–14 中度，15–19 中重度，20–27 重度。第 9 题 ≥ 1 时结果页显示心理援助热线。
