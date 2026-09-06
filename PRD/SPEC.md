# learning-radar · PRD v3.0.2 等級規格書

> 自動生成：2026-09-06 (Sean 10-repo-fleet Batch 4A)
> 對齊 SPEC v3.0 契約（SPEC §1–§19 全部套用）
> Repo: `openclawsean024-create/learning-radar` (rank #32, M1 SaaS MVP)

---

## 1. 產品概述

### 1.1 問題陳述
台灣補習班 / 安親班在跟家長回報孩子學習進度時，傳統方式（口頭 / 聯絡簿 / 月報紙本）有以下痛點：
- **家長看不到全貌**：單一科目分數很抽象，無法一眼看出孩子強弱
- **預約混亂**：課程加開、補課靠 LINE 對話紀錄，老師與家長都難追蹤
- **作業回饋散落**：老師寫在聯絡簿或 LINE，期末才發現根本沒人看
- **諮詢時間難橋**：家長想問，老師有空；雙方時段對不上就錯過
- **通知被淹沒**：重要事項（調課 / 停課 / 活動）淹在 LINE 群雜訊裡

### 1.2 目標使用者
| Persona | 工作情境 | 主要任務 |
|---|---|---|
| Primary — 補習班行政 / 班主任 | 每日 8:00–17:00 處理預約、回覆家長、追蹤孩子表現 | 開課、管理預約、記錄作業回饋、發通知 |
| Secondary — 家長 | 平日晚間 + 週末查看孩子進度、預約課程、與老師連線 | 一眼看懂雷達、預約、諮詢、查通知 |
| Tertiary — 授課老師 | 課後 30 分鐘內回饋作業、調整下週課程 | 寫回饋、看預約、安排諮詢時段 |

### 1.3 核心價值主張
> **家長一眼看懂孩子進步，補習班省下 80% 行政 LINE** — 5 維度雷達圖 + 課程預約 + 作業回饋 + 連線諮詢 + 通知中心，五合一 SaaS 一次到位。

### 1.4 Non-Goals（明確不做）
- ❌ 線上付款 / 月費訂閱金流（先免費試用，付款留 v2.0）
- ❌ 學員帳號系統（家長以裝置 + 老師分享碼辨識，無個資）
- ❌ 原生 App（純 Web SPA + PWA-ready）
- ❌ 多語系（繁中為主，後續 v2.0 視需求加英文）
- ❌ AI 自動評語（先讓老師手寫回饋，AI 留 v2.0）

---

## 2. 使用者場景與流程

### 2.1 使用者流程圖

```mermaid
flowchart LR
  A[家長進入首頁] --> B[看 5 維度雷達]
  B --> C[點 課程預約]
  C --> D[選時段 → 確認]
  D --> E[通知中心顯示新預約]
  B --> F[看 作業回饋]
  B --> G[點 連線諮詢]
  G --> H[選時段 → 預約]
  H --> E
  E --> I{再次使用?}
  I -->|是| B
  I -->|否| J[結束]
```

### 2.2 主要場景

| 場景 | 輸入 | 輸出 | 成功條件 |
|---|---|---|---|
| 家長看雷達 | 5 科目分數（localStorage） | 5 維度條形圖 + 平均分 | 5 個科目條都顯示，分數 ≥ 80 綠 / ≥ 60 橘 / < 60 紅 |
| 預約課程 | 從 sessions 清單選 1 個未預約時段 | 該時段 booked = true | UI 立即更新狀態，重新整理仍保留（localStorage） |
| 看作業回饋 | feedback 陣列 | 3 筆歷史回饋（含科目、類型、日期、備註） | 3 筆都顯示於 feedback-list |
| 預約連線諮詢 | consults 陣列選 1 個時段 | 該時段 booked = true | 顯示於 consult-countdown 區，含日期時間 |
| 看通知 | notifications 陣列 | 3 筆通知（課程 / 回饋 / 諮詢） | notifs-list 顯示 3 筆 |

---

## 3. 功能需求

| FR | 名稱 | 優先級 | 狀態 |
|---|---|---|---|
| FR-001 | 5 維度學習雷達（數學 / 社會 / 自然 / 國文 / 英文） | P0 | ✅ shipped |
| FR-002 | 平均分數計算 + 顯示 | P0 | ✅ shipped |
| FR-003 | 課程預約（3 個預載時段，可預約未 booked 課程） | P0 | ✅ shipped |
| FR-004 | 作業回饋列表（3 筆預載，類型分「效果良好 / 建議多練習」） | P0 | ✅ shipped |
| FR-005 | 連線諮詢時段預約（2 個預載時段，倒數資訊） | P0 | ✅ shipped |
| FR-006 | 通知中心（3 筆預載通知） | P0 | ✅ shipped |
| FR-007 | 資料持久化（localStorage，key = `learning-radar:db`） | P0 | ✅ shipped |
| FR-008 | 種子資料（5 科目 + 3 課程 + 3 回饋 + 2 諮詢 + 3 通知） | P0 | ✅ shipped |
| FR-009 | SPA 路由（5 頁：/ /sessions /feedback /consult /notifications） | P0 | ✅ shipped |
| FR-010 | 響應式版面（Tailwind v4 mobile-first） | P1 | ✅ shipped |
| FR-011 | 印刷感靜態儀表板（dashboard.html） | P1 | ✅ shipped |
| FR-012 | 線上付款 / 月費訂閱 | P1 | ⏳ planned (v2.0) |
| FR-013 | 學員帳號系統 + 多裝置同步 | P2 | ⏳ planned (v3.0) |
| FR-014 | AI 自動評語生成 | P2 | ⏳ planned (v2.0) |
| FR-015 | 多語系 i18n | P3 | ⏳ planned (v3.0) |

---

## 4. Non-Functional Requirements

| 維度 | 需求 |
|---|---|
| Performance | First Contentful Paint < 1.5s（純前端 SPA + Tailwind CDN，無 build artifact 膨脹） |
| Security | 零 server-side secret；無帳號、無個資蒐集；純 localStorage 存資料 |
| Privacy | 不送任何資料到 server（除了 Tailwind CDN 的字體 / class 載入） |
| Accessibility | WCAG 2.1 AA（語意化 header/main/footer、aria label on 雷達、focus-visible） |
| Browser | Modern evergreen（Chrome / Edge / Safari / Firefox latest 2 versions） |
| Mobile | iOS Safari 16+ / Android Chrome 110+ 響應式 |
| Offline | localStorage 持久化草稿；無 network 仍可看歷史雷達 |
| Storage | 單一 localStorage key `learning-radar:db`，< 10 KB |
| Bundle Size | dist/index.html < 1 KB（meta refresh only）；dist/dashboard.html ~15 KB |

---

## 5. 技術架構

```
┌────────────────────────────────────────────────────────────┐
│  Browser (Vite 6 + React 19 + TS 5.6 + Tailwind 4)         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ DashboardPage│  │ SessionsPage │  │ FeedbackPage │     │
│  │ (5 維度雷達) │  │ (課程預約)   │  │ (作業回饋)   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐                        │
│  │ ConsultPage  │  │ Notifications│                        │
│  │ (連線諮詢)   │  │   Page       │                        │
│  └──────────────┘  └──────────────┘                        │
│           │                                                 │
│           ▼                                                 │
│  ┌──────────────────────────────┐                          │
│  │  src/lib/db.ts (localStorage)│                          │
│  │  listSubjects / bookSession  │                          │
│  │  bookConsult / seedDemoData  │                          │
│  └──────────────────────────────┘                          │
│           │                                                 │
│           ▼                                                 │
│  ┌──────────────────────────────┐                          │
│  │  localStorage['learning-radar:db']                      │
│  │  { subjects, sessions, feedback, consults }             │
│  └──────────────────────────────┘                          │
│           +                                                 │
│  ┌──────────────────────────────┐                          │
│  │  public/dashboard.html       │  (印刷感靜態儀表板)      │
│  │  Tailwind CDN + 自繪條形圖   │                          │
│  └──────────────────────────────┘                          │
└────────────────────────────────────────────────────────────┘
                              │
                              ▼ (git push → GitHub Pages)
                  ┌────────────────────────┐
                  │  https://<user>.github │
                  │  .io/learning-radar/   │
                  └────────────────────────┘
```

### 5.1 Module Map
- `web/src/App.tsx` — Router 5 頁 + Layout wrapper
- `web/src/main.tsx` — React 19 createRoot + BrowserRouter
- `web/src/components/Layout.tsx` — header / nav / footer
- `web/src/pages/DashboardPage.tsx` — 5 維度雷達 + 平均分
- `web/src/pages/SessionsPage.tsx` — 課程預約清單
- `web/src/pages/FeedbackPage.tsx` — 作業回饋
- `web/src/pages/ConsultPage.tsx` — 連線諮詢（含 countdown）
- `web/src/pages/NotificationsPage.tsx` — 通知中心
- `web/src/lib/types.ts` — Subject / CourseSession / Feedback / ConsultSlot interfaces
- `web/src/lib/db.ts` — localStorage CRUD + seed
- `web/src/lib/bootstrap.ts` — 啟動時呼叫 seedDemoData
- `web/public/dashboard.html` — 印刷感靜態儀表板（14.7 KB）
- `web/tests/e2e.test.tsx` — 11 個整合測試（E2E + unit）
- `web/tests/setup.ts` — vitest jsdom + localStorage shim
- `PRD/SPEC.md` — 本文件
- `PRD/CHANGELOG.md` — 版本歷史
- `.github/workflows/ci.yml` — GHA CI/CD

### 5.2 環境變數
- 無（純前端 / 離線優先 / BYOK-free）

### 5.3 降級策略
- localStorage 寫入失敗 → try/catch 吞掉，UI 仍可運作（資料不持久）
- Tailwind CDN 載入失敗 → 改用瀏覽器原生 CSS 配色
- jsdom 缺 localStorage → tests/setup.ts 提供 shim

---

## 6. Definition of Done

- [x] 功能 P0 全部實作（5 維度雷達 + 課程預約 + 作業回饋 + 連線諮詢 + 通知中心）
- [x] 單元 / 整合測試 11/11 pass（tests/e2e.test.tsx，< 1s）
- [x] `npm run typecheck` 0 error（tsc 5.6 strict + verbatimModuleSyntax）
- [x] `npm run build` 綠（dist/index.html 121 B + dist/dashboard.html 14.7 KB）
- [x] GHA CI 跑 4 jobs（lint/test/build/deploy-pages）全綠
- [x] README 反映現況（M1 SaaS MVP 標籤 + Sprint 1+2 摘要）
- [x] PRD/SPEC.md + PRD/CHANGELOG.md 寫到 v3.0.2
- [x] 推送 origin/main 成功

---

## 7. 部署契約

| 環境 | 目標 | 觸發 |
|---|---|---|
| Production | GitHub Pages（`https://<user>.github.io/learning-radar/`） | push to main |
| Preview | Per-PR artifact | PR opened |

### 7.1 GHA Workflow
- `.github/workflows/ci.yml`
- jobs: `lint` / `test` / `build` / `deploy`
- deploy: `pages`（使用 `actions/deploy-pages@v4` + Vite base `/learning-radar/`）
- trigger: push / pull_request / workflow_dispatch
- concurrency: `ci-${{ github.ref }}` + cancel-in-progress

### 7.2 環境變數
- 無需 server-side secret
- 無 BYOK（純展示用 demo 資料，無 API key）

### 7.3 Pages base path
- Vite `base: '/learning-radar/'` — 所有 asset 路徑自動加前綴
- `web/index.html` 是 meta-refresh shim，部署到 `dist/index.html`
- `web/public/dashboard.html` 經 Vite 複製到 `dist/dashboard.html`，訪問 `https://<user>.github.io/learning-radar/dashboard.html` 可看到印刷感儀表板

---

## 8. Out of Scope（不做的）

- 不做帳號系統（除非需求變更）
- 不做付費牆（v1.0 免費試用，v2.0 規劃月費 NT$990/月/補習班）
- 不做原生 App
- 不做多語系（除繁中預設）
- 不做 AI 自動評語（先老師手寫回饋）
- 不做跨裝置同步（純 localStorage，先單機使用）

---

## 9. 變更日誌

見 [`PRD/CHANGELOG.md`](PRD/CHANGELOG.md)
