'use client'

import { useEffect, useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import styles from './results.module.css'

export default function ResultsPage() {
  const router = useRouter()
  const params = useSearchParams()
  const score = parseInt(params.get('score') || '0')
  const total = parseInt(params.get('total') || '5')
  const pct = Math.round((score / total) * 100)
  const passed = pct >= 80

  const [displayPct, setDisplayPct] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDisplayPct((prev) => { if (prev >= pct) { clearInterval(timer); return pct } return prev + 2 })
    }, 20)
    return () => clearInterval(timer)
  }, [pct])

  const handleContinue = useCallback(async () => {
    try {
      await fetch('/api/auth/assessment-done', { method: 'POST' })
    } catch {}
    router.push(passed ? '/bonus' : '/assessment')
  }, [passed, router])

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.scoreRing}>
          <svg viewBox="0 0 120 120" className={styles.svg}>
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--border)" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="52"
              fill="none"
              stroke={passed ? 'var(--accent)' : 'var(--error)'}
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 52}`}
              strokeDashoffset={`${2 * Math.PI * 52 * (1 - displayPct / 100)}`}
              strokeLinecap="round"
              style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 0.1s linear' }}
            />
          </svg>
          <div className={styles.scoreCenter}>
            <span className={styles.scorePct} style={{ color: passed ? 'var(--accent)' : 'var(--error)' }}>
              {displayPct}%
            </span>
          </div>
        </div>

        <div className={styles.result}>
          <span className={styles.resultEmoji}>{passed ? '🎉' : '😔'}</span>
          <h1 className={styles.resultTitle}>
            {passed ? 'Congratulations! You passed' : 'Keep practicing!'}
          </h1>
          <p className={styles.resultScore}>Score: {score}/{total} correct answers</p>
          <p className={styles.resultDesc}>
            {passed
              ? 'You are now eligible for AI training tasks. Welcome to Business Hub!'
              : 'You need 80% to pass. Review the topics and try again.'}
          </p>
          {passed && (
            <div className={styles.eligibleBadge}>
              ✅ Eligible for AI training tasks
            </div>
          )}
        </div>

        <button
          className="btn-primary"
          style={{ width: '100%', marginTop: '28px' }}
          onClick={handleContinue}
        >
          {passed ? 'Continue to Dashboard →' : 'Retake Assessment'}
        </button>
      </div>
    </div>
  )
}
