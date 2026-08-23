import type { Subject, CourseSession, Feedback, ConsultSlot } from './types'
const KEY = 'learning-radar:db'
interface DBSchema { subjects: Subject[]; sessions: CourseSession[]; feedback: Feedback[]; consults: ConsultSlot[] }
function read(): DBSchema {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) { const p = JSON.parse(raw); if (Array.isArray(p.subjects)) return p }
  } catch {}
  return { subjects: [], sessions: [], feedback: [], consults: [] }
}
function write(db: DBSchema) { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch {} }

export function seedDemoData() {
  const db = read()
  if (db.subjects.length > 0) return
  db.subjects = [
    { name: '數學', score: 85 }, { name: '社會', score: 69 }, { name: '自然', score: 71 },
    { name: '國文', score: 76 }, { name: '英文', score: 82 },
  ]
  db.sessions = [
    { id: 'c1', subject: '數學應用練習', teacher: '王老師', date: '2026-05-20', time: '21:00', booked: true },
    { id: 'c2', subject: '閱讀理解練習', teacher: '王老師', date: '2026-05-21', time: '18:00', booked: false },
    { id: 'c3', subject: '國文閱讀寫作', teacher: '王老師', date: '2026-05-22', time: '19:00', booked: false },
  ]
  db.feedback = [
    { id: 'f1', subject: '數學', type: '效果良好', date: '2026-05-21', note: '二次函數複習效果良好' },
    { id: 'f2', subject: '英文', type: '效果良好', date: '2026-05-20', note: '閱讀理解進步明顯' },
    { id: 'f3', subject: '自然', type: '建議多練習', date: '2026-05-19', note: '基礎演練建議加強' },
  ]
  db.consults = [
    { id: 'cs1', date: '2026-06-04', time: '16:00', booked: false },
    { id: 'cs2', date: '2026-06-04', time: '21:00', booked: false },
  ]
  write(db)
}
export function getDB(): DBSchema { return read() }
export function listSubjects(): Subject[] { return read().subjects }
export function listSessions(): CourseSession[] { return read().sessions }
export function listFeedback(): Feedback[] { return read().feedback }
export function listConsults(): ConsultSlot[] { return read().consults }
export function averageScore(): number {
  const subs = read().subjects
  if (subs.length === 0) return 0
  return Math.round(subs.reduce((s, x) => s + x.score, 0) / subs.length)
}
export function bookSession(id: string) {
  const db = read()
  const s = db.sessions.find(x => x.id === id)
  if (s) { s.booked = true; write(db) }
}
export function bookConsult(id: string) {
  const db = read()
  const c = db.consults.find(x => x.id === id)
  if (c) { c.booked = true; write(db) }
}
