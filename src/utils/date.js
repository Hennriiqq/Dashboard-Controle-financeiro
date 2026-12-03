const dateFormatter = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

const shortMonthFormatter = new Intl.DateTimeFormat('pt-BR', {
  month: 'short',
})

const longMonthFormatter = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
})

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1)

export function formatDate(dateString) {
  return dateFormatter.format(new Date(`${dateString}T12:00:00`))
}

export function getMonthKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')

  return `${year}-${month}`
}

export function parseMonthKey(monthKey) {
  const [year, month] = monthKey.split('-').map(Number)

  return { year, month }
}

export function formatMonthLabel(monthKey) {
  const { year, month } = parseMonthKey(monthKey)
  const label = longMonthFormatter.format(new Date(year, month - 1, 1))

  return `${capitalize(label)} de ${year}`
}

export function shiftMonthKey(monthKey, offset) {
  const { year, month } = parseMonthKey(monthKey)

  return getMonthKey(new Date(year, month - 1 + offset, 1))
}

export function getMonthKeysEndingAt(monthKey, count) {
  return Array.from({ length: count }, (_, index) => {
    const key = shiftMonthKey(monthKey, index - (count - 1))
    const { year, month } = parseMonthKey(key)
    const label = shortMonthFormatter
      .format(new Date(year, month - 1, 1))
      .replace('.', '')

    return { key, label: capitalize(label) }
  })
}

export function getYearMonthKeys(year) {
  return Array.from({ length: 12 }, (_, index) => {
    const key = `${year}-${String(index + 1).padStart(2, '0')}`
    const label = shortMonthFormatter
      .format(new Date(year, index, 1))
      .replace('.', '')

    return { key, label: capitalize(label) }
  })
}

export function getTodayKey() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getCurrentMonthKey() {
  return getMonthKey()
}
