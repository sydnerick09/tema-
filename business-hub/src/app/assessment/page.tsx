'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ASSESSMENT_QUESTIONS } from '@/lib/tasks'
import styles from './assessment.module.css'

export default function AssessmentPage() {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [started, setStarted] = useState(false)

  const question = ASSESSMENT_QUESTIONS[step]
  const total = ASSESSMENT_QUESTIONS.length

  const handleNext = () => {
    if (selected === null) return
    const newAnswers = [...answers, selected]

    if (step + 1 >= total) {
      const score = newAnswers.filter((a, i) => a === ASSESSMENT_QUESTIONS[i].correct).length
      router.push(`/results?score=${score}&total=${total}`)
    } else {
      setAnswers(newAnswers)
      setSelected(null)
      setStep(step + 1)
    }
  }

  const handlePrev = () => {
    if (step === 0) return
    setStep(step - 1)
    setSelected(answers[step - 1] ?? null)
    setAnswers(answers.slice(0, step - 1))
  }

  if (!started) {
    return (
      <div className={styles.page}>
        <div className={styles.introCard}>
          <div className={styles.logoRow}>
            <span className={styles.logoIcon}>◈</span>
            <span>Business Hub</span>
          </div>
          <div className={styles.introIcon}>🧠</div>
          <h1 className={styles.introTitle}>AI Training Assessment</h1>
          <p className={styles.introDesc}>
            Complete this adaptive assessment to unlock your task queue. It takes 2–5 minutes.
          </p>
          <div className={styles.introFeatures}>
            <span>✅ 5 questions</span>
            <span>⏱ 2–5 minutes</span>
            <span>🎯 Pass score: 80%</span>
          </div>
          <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }} onClick={() => setStarted(true)}>
            Start Assessment
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Progress */}
        <div className={styles.progressRow}>
          <span className={styles.stepLabel}>Step {step + 1} of {total}</span>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${((step + 1) / total) * 100}%` }} />
          </div>
        </div>

        <div className={styles.categoryBadge}>{question.type.replace('-', ' ')}</div>

        <h2 className={styles.question}>{question.question}</h2>

        <div className={styles.options}>
          {question.options.map((opt, i) => (
            <button
              key={i}
              className={`${styles.option} ${selected === i ? styles.optionSelected : ''}`}
              onClick={() => setSelected(i)}
            >
              <span className={styles.optionLetter}>{String.fromCharCode(65 + i)}</span>
              <span className={styles.optionText}>{opt}</span>
            </button>
          ))}
        </div>

        <div className={styles.navRow}>
          <button
            className="btn-secondary"
            onClick={handlePrev}
            disabled={step === 0}
            style={{ padding: '12px 24px' }}
          >
            ← Previous
          </button>
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={selected === null}
            style={{ padding: '12px 24px' }}
          >
            {step + 1 >= total ? 'Submit' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}
