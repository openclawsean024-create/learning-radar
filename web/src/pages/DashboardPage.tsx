import { listSubjects, averageScore } from '../lib/db'

export default function DashboardPage() {
  const subs = listSubjects()
  const avg = averageScore()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">您好,王小明家長</h1>
      <div className="text-xs text-slate-500 mb-6">王小明 · 國中二年級</div>

      <div className="border border-slate-200 rounded p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-medium">學習進度雷達</h2>
          <div className="text-sm text-slate-500">平均 {avg} 分</div>
        </div>
        <div className="space-y-2" data-testid="radar-subjects">
          {subs.map(s => (
            <div key={s.name} className="flex items-center gap-3" data-testid={`subj-${s.name}`}>
              <span className="w-12 text-sm">{s.name}</span>
              <div className="flex-1 h-3 bg-slate-100 rounded relative">
                <div className={`h-full rounded ${s.score >= 80 ? 'bg-green-500' : s.score >= 60 ? 'bg-orange-500' : 'bg-red-500'}`} style={{ width: `${s.score}%` }} />
              </div>
              <span className="w-10 text-right text-sm font-bold" data-testid={`subj-score-${s.name}`}>{s.score}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
