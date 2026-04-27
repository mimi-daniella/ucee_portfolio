/**
 * Sanitize a plain text string — strips HTML tags and limits length.
 */
export function sanitizeText(str, maxLength = 500) {
  if (typeof str !== 'string') return ''
  return str
    .replace(/<[^>]*>/g, '')           // strip HTML tags
    .replace(/[<>"'`]/g, '')           // strip dangerous chars
    .trim()
    .slice(0, maxLength)
}

/**
 * Validate an email address.
 */
export function isValidEmail(email) {
  const re = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
  return re.test(String(email).toLowerCase())
}

/**
 * Simple rate limiter using localStorage.
 * Returns true if the action is allowed, false if rate-limited.
 */
export function checkRateLimit(key, limitMs = 60000) {
  const now = Date.now()
  const stored = localStorage.getItem(key)
  if (stored) {
    const last = parseInt(stored, 10)
    if (now - last < limitMs) {
      return false
    }
  }
  localStorage.setItem(key, String(now))
  return true
}

/**
 * Encode data as URLSearchParams for serverless form handlers.
 */
export function encode(data) {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&')
}
