export default function NotificationsPage() {
  const notifs = [
    { id: 'n1', type: '課程預約', text: '數學應用練習已預約 5/20', time: '14:30' },
    { id: 'n2', type: '作業回饋', text: '數學:二次函數複習效果良好', time: '10:00' },
    { id: 'n3', type: '連線諮詢', text: '提醒您線上諮詢日期將近', time: '昨日' },
  ]
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🔔 通知中心</h1>
      <div className="space-y-2" data-testid="notifs-list">
        {notifs.map(n => (
          <div key={n.id} className="border border-slate-200 rounded p-3" data-testid={`notif-${n.id}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded">{n.type}</span>
              <span className="text-xs text-slate-400">{n.time}</span>
            </div>
            <div className="text-sm mt-2">{n.text}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
