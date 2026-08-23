export interface Subject {
  name: string  // 數學 / 社會 / 自然 / 國文 / 英文
  score: number  // 0-100
}

export interface CourseSession {
  id: string
  subject: string
  teacher: string
  date: string
  time: string
  booked: boolean
}

export interface Feedback {
  id: string
  subject: string
  type: '效果良好' | '建議多練習'
  date: string
  note: string
}

export interface ConsultSlot {
  id: string
  date: string
  time: string
  booked: boolean
}
