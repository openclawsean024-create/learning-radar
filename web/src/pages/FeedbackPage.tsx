import { listFeedback } from '../lib/db'
export default function FeedbackPage() {
  const items = listFeedback()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📋 作業回饋</h1>
      <div className="space-y-2" data-testid="feedback-list">
        {items.map(f => (
          <div key={f.id} className="border border-slate-200 rounded p-3" data-testid={`fb-${f.id}`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-sm">{f.subject} - {f.note}</div>
                <div className="text-xs text-slate-500">{f.date}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded ${f.type === '效果良好' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{f.type}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
