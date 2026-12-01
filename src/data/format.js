// Human-readable answer for a question (review screen, history and the assistant).
export function formatAnswer(question, value, lang, t) {
  if (value === undefined || value === '') return t('triage.notAnswered')
  if (question.type === 'scale') return `${value} / 10`
  if (question.type === 'open') return value
  return question.options.find((o) => o.value === value)?.[lang] ?? value
}

// "12 de outubro" / "12 October" for an ISO date; today's entries read "Hoje" / "Today".
export function formatDate(iso, lang, t) {
  if (!iso) return t('home.today')
  return new Date(`${iso}T12:00:00`).toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', {
    day: 'numeric',
    month: 'long',
  })
}
