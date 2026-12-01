import { useState } from 'react'
import { CircleCheck } from 'lucide-react'
import { useSettings } from '../context/SettingsContext.jsx'

// 1–7 rating of a past triage (same scale as the SEQ used in the usability tests),
// so the service can keep improving (report: "review previous triage processes").
export default function RatingScale({ rating, onRate }) {
  const { t } = useSettings()
  const [score, setScore] = useState(rating?.score)
  const [comment, setComment] = useState(rating?.comment ?? '')
  const [editing, setEditing] = useState(!rating)

  if (!editing) {
    return (
      <section className="card rating rating--done" id="avaliar" aria-live="polite">
        <span className="row" style={{ gap: 'var(--sp-2)' }}>
          <CircleCheck size={22} color="var(--c-ok)" aria-hidden="true" />
          <strong>{t('rating.thanks')}</strong>
        </span>
        <p className="small muted">{t('rating.yourScore', { n: rating?.score ?? score })}</p>
        {(rating?.comment ?? comment) && <p className="small">“{rating?.comment ?? comment}”</p>}
        <button className="btn btn--ghost" style={{ alignSelf: 'flex-start' }} onClick={() => setEditing(true)}>
          {t('rating.change')}
        </button>
      </section>
    )
  }

  return (
    <section className="card rating" id="avaliar" aria-labelledby="rating-title">
      <h2 id="rating-title" className="title-l">{t('rating.title')}</h2>
      <p className="small muted">{t('rating.text')}</p>
      <div className="rating__scale" role="radiogroup" aria-label={t('rating.title')}>
        {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => (
          <button key={n} role="radio" aria-checked={score === n} className="rating__item" onClick={() => setScore(n)}>
            {n}
          </button>
        ))}
      </div>
      <div className="row row--between small muted">
        <span>1 · {t('rating.low')}</span>
        <span>7 · {t('rating.high')}</span>
      </div>
      {score && (
        <>
          <div className="textbox">
            <textarea
              rows={2}
              aria-label={t('rating.comment')}
              placeholder={t('rating.comment')}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
          <button
            className="btn btn--primary btn--block"
            onClick={() => {
              onRate({ score, comment: comment.trim() })
              setEditing(false)
            }}
          >
            {t('rating.send')}
          </button>
        </>
      )}
    </section>
  )
}
