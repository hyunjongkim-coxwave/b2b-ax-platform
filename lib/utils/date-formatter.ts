import { format, formatDistance, formatRelative } from 'date-fns'
import { ko } from 'date-fns/locale'

/**
 * 날짜를 '2025년 1월 30일' 형식으로 포맷팅
 */
export function formatDate(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, 'yyyy년 M월 d일', { locale: ko })
  } catch (error) {
    return '날짜 형식 오류'
  }
}

/**
 * 날짜와 시간을 '2025년 1월 30일 14:30' 형식으로 포맷팅
 */
export function formatDateTime(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, 'yyyy년 M월 d일 HH:mm', { locale: ko })
  } catch (error) {
    return '날짜 형식 오류'
  }
}

/**
 * 날짜를 '2025-01-30' 형식으로 포맷팅
 */
export function formatDateISO(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, 'yyyy-MM-dd')
  } catch (error) {
    return '날짜 형식 오류'
  }
}

/**
 * 상대적 시간 표시 ('3일 전', '방금 전' 등)
 */
export function formatRelativeTime(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return formatDistance(dateObj, new Date(), {
      addSuffix: true,
      locale: ko,
    })
  } catch (error) {
    return '날짜 형식 오류'
  }
}

/**
 * 상대적 날짜 표시 ('어제 14:30', '오늘 오전 9:00' 등)
 */
export function formatRelativeDate(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return formatRelative(dateObj, new Date(), { locale: ko })
  } catch (error) {
    return '날짜 형식 오류'
  }
}

/**
 * 시간만 표시 ('14:30')
 */
export function formatTime(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, 'HH:mm')
  } catch (error) {
    return '시간 형식 오류'
  }
}

/**
 * 간단한 날짜 표시 ('1/30')
 */
export function formatShortDate(date: string | Date): string {
  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date
    return format(dateObj, 'M/d')
  } catch (error) {
    return '날짜 형식 오류'
  }
}

/**
 * 기간 계산 (시작일부터 종료일까지)
 */
export function formatDateRange(startDate: string | Date, endDate: string | Date): string {
  try {
    const start = formatDate(startDate)
    const end = formatDate(endDate)
    return `${start} ~ ${end}`
  } catch (error) {
    return '날짜 형식 오류'
  }
}
