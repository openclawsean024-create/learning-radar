import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'
import { listSubjects, listSessions, listFeedback, listConsults, averageScore, bookSession, bookConsult, seedDemoData, getDB } from '../src/lib/db'

function renderAt(p: string) { return render(<MemoryRouter initialEntries={[p]}><App /></MemoryRouter>) }

beforeEach(async () => {
  localStorage.clear()
  seedDemoData()
})

describe('Sprint 1 E2E - 學習進度雷達', () => {
  it('5 個科目預載', () => {
    expect(listSubjects().length).toBe(5)
  })

  it('平均分數計算正確', () => {
    const subs = listSubjects()
    const expected = Math.round(subs.reduce((s, x) => s + x.score, 0) / subs.length)
    expect(averageScore()).toBe(expected)
  })

  it('Dashboard 顯示雷達 5 維度', () => {
    renderAt('/')
    const subs = screen.getByTestId('radar-subjects')
    expect(subs.children.length).toBe(5)
    expect(screen.getByTestId('subj-數學').textContent).toContain('85')
  })

  it('課程預約預載 3 個', () => {
    expect(listSessions().length).toBe(3)
  })

  it('可預約課程', () => {
    const c = listSessions().find(s => !s.booked)!
    bookSession(c.id)
    expect(getDB().sessions.find(s => s.id === c.id)!.booked).toBe(true)
  })

  it('作業回饋預載 3 筆', () => {
    expect(listFeedback().length).toBe(3)
  })

  it('連線諮詢預載 2 個時段', () => {
    expect(listConsults().length).toBe(2)
  })

  it('可預約諮詢時段', () => {
    const c = listConsults()[0]
    bookConsult(c.id)
    expect(getDB().consults.find(x => x.id === c.id)!.booked).toBe(true)
  })

  it('通知中心 3 個通知', () => {
    renderAt('/notifications')
    expect(screen.getByTestId('notifs-list').children.length).toBe(3)
  })

  it('連線諮詢頁有倒數資訊', () => {
    renderAt('/consult')
    expect(screen.getByTestId('consult-countdown').textContent).toContain('2026/05/29')
  })

  it('反饋頁預載 3 筆', () => {
    renderAt('/feedback')
    expect(screen.getByTestId('feedback-list').children.length).toBe(3)
  })
})
