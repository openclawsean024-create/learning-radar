import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold">📚 學習進度雷達</Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link to="/" className="hover:underline">首頁</Link>
            <Link to="/sessions" className="hover:underline">課程預約</Link>
            <Link to="/feedback" className="hover:underline">作業回饋</Link>
            <Link to="/consult" className="hover:underline">連線諮詢</Link>
            <Link to="/notifications" className="hover:underline">通知中心</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">{children}</main>
      <footer className="border-t border-slate-200 py-4 text-center text-xs text-slate-500">學習進度雷達 · Sprint 1 · 家長一眼看懂孩子進步</footer>
    </div>
  )
}
