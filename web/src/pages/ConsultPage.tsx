import { useState } from 'react'
import { listConsults, bookConsult } from '../lib/db'

export default function ConsultPage() {
  const [, setTick] = useState(0)
  const consults = listConsults()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">📞 連線諮詢</h1>
      <div className="text-sm text-slate-500 mb-4" data-testid="consult-countdown">線上服務日期:2026/05/29</div>
      <div className="space-y-2 mb-4" data-testid="consult-slots">
        {consults.map(c => (
          <div key={c.id} className="border border-slate-200 rounded p-3 flex items-center justify-between" data-testid={`cs-${c.id}`}>
            <div className="text-sm">{c.date} {c.time}</div>
            <button onClick={() => { bookConsult(c.id); setTick(t => t + 1) }}
              disabled={c.booked}
              className={`text-xs px-3 py-1 rounded ${c.booked ? 'bg-green-100 text-green-700' : 'bg-orange-500 text-white'}`}
              data-testid={`cs-book-${c.id}`}>
              {c.booked ? '✓ 已預約' : '預約'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
