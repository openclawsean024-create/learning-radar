import { useState } from 'react'
import { listSessions, bookSession } from '../lib/db'

export default function SessionsPage() {
  const [, setTick] = useState(0)
  const sessions = listSessions()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📅 課程預約</h1>
      <div className="space-y-2" data-testid="sessions-list">
        {sessions.map(s => (
          <div key={s.id} className="border border-slate-200 rounded p-3 flex items-center justify-between" data-testid={`sess-${s.id}`}>
            <div>
              <div className="font-medium text-sm">{s.subject}</div>
              <div className="text-xs text-slate-500">{s.teacher} · {s.date} {s.time}</div>
            </div>
            <button onClick={() => { bookSession(s.id); setTick(t => t + 1) }}
              disabled={s.booked}
              className={`text-xs px-3 py-1 rounded ${s.booked ? 'bg-green-100 text-green-700' : 'bg-orange-500 text-white'}`}
              data-testid={`book-${s.id}`}>
              {s.booked ? '✓ 已預約' : '預約'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
