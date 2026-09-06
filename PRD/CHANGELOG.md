# learning-radar · 變更日誌

> 自動生成：2026-09-06 (Sean 10-repo-fleet Batch 4A)
> 對齊 SPEC v3.0 契約

---

## v3.0.2 — 2026-09-06 · fleet upgrade

**v3.0.2 完成於 2026-09-06 by Sean 10-repo-fleet**

### 新增
- `PRD/SPEC.md` — 9 章 v3.0.2 規格書（產品概述 / 場景 / FR / NFR / 架構 / DoD / 部署 / Out-of-scope / 變更日誌）
- `PRD/CHANGELOG.md` — 本文件
- `.github/workflows/ci.yml` — 4-job GHA CI（lint / test / build / deploy-pages）

### 驗證
- `npm run typecheck` 0 error（tsc 5.6 strict + verbatimModuleSyntax）
- `npm test` 11/11 pass（tests/e2e.test.tsx, ~30ms）
- `npm run build` 綠（dist/index.html 121 B + dist/dashboard.html 14.7 KB）

### 部署
- GitHub Pages base `/learning-radar/`
- 訪問路徑：
  - SPA 入口：`https://<user>.github.io/learning-radar/`（meta-refresh → dashboard.html）
  - 印刷感儀表板：`https://<user>.github.io/learning-radar/dashboard.html`

---

## v0.1.0 — 2026-09-05 · Sprint 1+2 initial MVP

由 OpenClaw Overnight Dev 建立的 M1 SaaS MVP 初版（commit `af5212c`）。

### 功能（5 P0 全部 shipped）
- 5 維度學習雷達（數學 / 社會 / 自然 / 國文 / 英文）+ 平均分
- 課程預約（3 預載時段，可預約未 booked 課程）
- 作業回饋（3 預載，類型分「效果良好 / 建議多練習」）
- 連線諮詢（2 預載時段 + 倒數資訊）
- 通知中心（3 預載通知）

### 技術棧
- Vite 6 + React 19 + TypeScript 5.6 strict
- Tailwind v4（CDN on dashboard.html, plugin on SPA）
- React Router 7
- Vitest 2.1.9 + jsdom + @testing-library/react 16
- localStorage 持久化（key = `learning-radar:db`）

### 結構
```
learning-radar/
├── web/
│   ├── index.html          (Vite 入口，meta-refresh)
│   ├── public/dashboard.html (印刷感靜態儀表板 14.7 KB)
│   ├── src/App.tsx + main.tsx
│   ├── src/components/Layout.tsx
│   ├── src/pages/{Dashboard,Sessions,Feedback,Consult,Notifications}Page.tsx
│   ├── src/lib/{types,db,bootstrap}.ts
│   └── tests/e2e.test.tsx (11 個整合測試)
├── GOAL.md
├── README.md
└── .gitignore
```

### 設計決策
- 純前端 + localStorage，無後端，無帳號，無個資
- Vite base `/learning-radar/` — 為 GitHub Pages 子路徑部署設計
- 雙入口：`index.html`（SPA 入口）+ `dashboard.html`（印刷感儀表板，給「看一眼就懂」的家長）
- 種子資料 5 科目 / 3 課程 / 3 回饋 / 2 諮詢 / 3 通知（demo 用）

### 已知問題（v0.1.0 留下，v3.0.2 未修）
- `web/index.html` meta-refresh 指向 `./public/dashboard.html`，但 Vite 部署時實際路徑是 `/dashboard.html`（public/* → dist/ 根目錄）。直接訪問 `https://<user>.github.io/learning-radar/dashboard.html` 可正常顯示 — 為預期行為
- 無 ESLint 設定（用 `tsc --noEmit` 作為 typecheck gate）
- 無真實使用者 / 認證 / 同步機制（純 localStorage，單機使用）

---

## 後續規劃

### v1.1 — 微迭代
- 補 ESLint 9 + typescript-eslint v8（與 fleet 其他 repo 對齊）
- 加 `tests/types.test.ts`（Subject / CourseSession / Feedback / ConsultSlot 介面 smoke test）
- 加 `tests/db.test.ts`（CRUD 24 個 case）

### v2.0 — 商業化
- 月費 NT$990/月/補習班
- 串接金流（藍新 / 歐付寶）
- 補習班後台 admin（新增 / 編輯學生）
- 推播通知（Web Push API）

### v3.0 — 規模化
- 學員帳號系統 + 多裝置雲端同步（Supabase）
- AI 自動評語生成（GPT-4o-mini）
- 多語系 i18n（繁中 / 英文）
- 原生 App（Capacitor 包 SPA）
