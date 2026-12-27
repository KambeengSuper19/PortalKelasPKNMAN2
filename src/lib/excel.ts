import * as XLSX from 'xlsx'
import type { AttendanceRecap, Class } from '@/types'

export function exportAttendanceToExcel(
  recap: AttendanceRecap[],
  classData: Class,
  monthLabel: string
): void {
  const rows = recap.map((item, index) => ({
    'No': index + 1,
    'NIS': item.student.nis ?? '-',
    'Nama Siswa': item.student.full_name,
    'Hadir (H)': item.hadir,
    'Izin (I)': item.izin,
    'Sakit (S)': item.sakit,
    'Alpa (A)': item.alpa,
    'Total Hari': item.total,
    '% Kehadiran': `${item.percentage.toFixed(1)}%`,
  }))

  const worksheet = XLSX.utils.json_to_sheet(rows)

  // Lebar kolom
  worksheet['!cols'] = [
    { wch: 4 },   // No
    { wch: 14 },  // NIS
    { wch: 30 },  // Nama Siswa
    { wch: 10 },  // Hadir
    { wch: 10 },  // Izin
    { wch: 10 },  // Sakit
    { wch: 10 },  // Alpa
    { wch: 10 },  // Total
    { wch: 14 },  // %
  ]

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Rekap Absensi')

  const fileName = `Rekap_${classData.class_name}_${monthLabel}.xlsx`
    .replace(/\s+/g, '_')

  XLSX.writeFile(workbook, fileName)
}
