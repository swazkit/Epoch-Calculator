/**
 * Convert epoch timestamp to human-readable format
 * Handles both seconds and milliseconds
 */
export function epochToHuman(timestamp) {
  // Auto-detect if timestamp is in seconds or milliseconds
  const ts = timestamp.toString().length > 10 ? timestamp : timestamp * 1000
  const date = new Date(ts)

  return {
    local: date.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }),
    utc: date.toISOString().replace('T', ' ').replace('.000Z', ' UTC'),
    relative: getRelativeTime(date)
  }
}

/**
 * Convert human date/time to epoch timestamp
 */
export function humanToEpoch(dateString, timeString) {
  const dateTime = new Date(`${dateString}T${timeString}`)
  
  return {
    seconds: Math.floor(dateTime.getTime() / 1000),
    milliseconds: dateTime.getTime()
  }
}

/**
 * Get relative time string (e.g., "3 hours ago")
 */
export function getRelativeTime(date) {
  const now = new Date()
  const diffMs = now - date
  const diffSec = Math.floor(Math.abs(diffMs) / 1000)
  const isFuture = diffMs < 0

  if (diffSec < 60) {
    return isFuture ? 'in a few seconds' : 'just now'
  }

  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) {
    return isFuture 
      ? `in ${diffMin} minute${diffMin !== 1 ? 's' : ''}`
      : `${diffMin} minute${diffMin !== 1 ? 's' : ''} ago`
  }

  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) {
    return isFuture
      ? `in ${diffHour} hour${diffHour !== 1 ? 's' : ''}`
      : `${diffHour} hour${diffHour !== 1 ? 's' : ''} ago`
  }

  const diffDay = Math.floor(diffHour / 24)
  if (diffDay < 30) {
    return isFuture
      ? `in ${diffDay} day${diffDay !== 1 ? 's' : ''}`
      : `${diffDay} day${diffDay !== 1 ? 's' : ''} ago`
  }

  const diffMonth = Math.floor(diffDay / 30)
  if (diffMonth < 12) {
    return isFuture
      ? `in ${diffMonth} month${diffMonth !== 1 ? 's' : ''}`
      : `${diffMonth} month${diffMonth !== 1 ? 's' : ''} ago`
  }

  const diffYear = Math.floor(diffMonth / 12)
  return isFuture
    ? `in ${diffYear} year${diffYear !== 1 ? 's' : ''}`
    : `${diffYear} year${diffYear !== 1 ? 's' : ''} ago`
}