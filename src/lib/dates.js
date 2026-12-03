// All dates are 'YYYY-MM-DD' strings in the computer's local time.
const pad = (n) => String(n).padStart(2, '0')

export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const parseISO = (s) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export const addDays = (s, n) => {
  const d = parseISO(s)
  d.setDate(d.getDate() + n)
  return toISO(d)
}
export const formatDate = (s, opts = { weekday: 'short', day: 'numeric', month: 'short' }) =>
  parseISO(s).toLocaleDateString('en-GB', opts)
export const shortDate = (s) => formatDate(s, { day: 'numeric', month: 'short' })
