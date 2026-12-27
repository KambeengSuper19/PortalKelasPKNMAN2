export interface Profile {
  id: string
  email: string
  full_name: string | null
  school_name: string | null
  created_at: string
}

export interface Class {
  id: string
  teacher_id: string
  class_name: string
  subject_name: string
  student_access_code: string
  created_at: string
}

export interface Student {
  id: string
  class_id: string
  teacher_id: string
  nis: string | null
  full_name: string
  qr_token: string
  created_at: string
}

export interface Material {
  id: string
  class_id: string
  teacher_id: string
  title: string
  chapter: string
  description: string | null
  resource_url: string
  resource_type: 'youtube' | 'gdrive' | 'pdf' | 'canva' | null
  created_at: string
}

export interface Attendance {
  id: string
  class_id: string
  student_id: string
  teacher_id: string
  attendance_date: string
  status: 'Hadir' | 'Izin' | 'Sakit' | 'Alpa'
  scan_method: 'QR_SCAN' | 'MANUAL'
  scanned_at: string
}

export interface AttendanceRecap {
  student: Student
  hadir: number
  izin: number
  sakit: number
  alpa: number
  total: number
  percentage: number
}

export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa'
export type ResourceType = 'youtube' | 'gdrive' | 'pdf' | 'canva'
