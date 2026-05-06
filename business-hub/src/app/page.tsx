'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function LandingPage() {
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleCreateAccount = () => {
    if (!agreed) {
      setError('Please accept the terms and conditions to continue.')
      return
    }
    setError('')
    router.push('/auth/signup')
  }

  return (
    <div className={styles.page}>
      {/* Nav */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>◈</span>
            <span className={styles.logoText}>Business Hub</span>
          </div>
          <button className="btn-secondary" onClick={() => router.push('/auth/signin')} style={{ padding: '10px 20px', fontSize: '0.875rem' }}>
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroGrid} />
        <div className="container">
          <div className={styles.heroContent}>
            <div className={`badge badge-accent ${styles.heroBadge}`}>
              🚀 Now accepting new members
            </div>
            <h1 className={styles.heroTitle}>
              Welcome to the<br />
              <span className="gradient-text">future of earning</span>
            </h1>
            <p className={styles.heroDesc}>
              Complete AI-assisted microtasks and earn real rewards. Text annotation, content classification, data clarification — all from your phone.
            </p>
            <div className={styles.heroStats}>
              <div className={styles.stat}>
                <span className={styles.statNum}>KSh 100</span>
                <span className={styles.statLabel}>Signup Bonus</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>50+</span>
                <span className={styles.statLabel}>Daily Tasks</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statNum}>M-Pesa</span>
                <span className={styles.statLabel}>Instant Payout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tasks Preview */}
      <section className={styles.tasksSection}>
        <div className="container">
          <h2 className={styles.sectionHeading}>Task types you'll complete</h2>
          <div className={styles.taskCards}>
            {[
              { icon: '🏷️', title: 'Text Annotation', desc: 'Label NLP data with sentiment, intent, and entity tags', reward: 'KSh 10–25 per task' },
              { icon: '📂', title: 'Content Classification', desc: 'Sort news, products, and documents into correct categories', reward: 'KSh 12–30 per task' },
              { icon: '🔍', title: 'Data Clarification', desc: 'Clean and validate datasets for AI training pipelines', reward: 'KSh 8–20 per task' },
              { icon: '🌐', title: 'Translation QA', desc: 'Verify language translations for accuracy and fluency', reward: 'KSh 15–35 per task' },
            ].map((task) => (
              <div key={task.title} className={styles.taskCard}>
                <div className={styles.taskIcon}>{task.icon}</div>
                <h3 className={styles.taskTitle}>{task.title}</h3>
                <p className={styles.taskDesc}>{task.desc}</p>
                <span className={styles.taskReward}>{task.reward}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <div className="container">
          <h2 className={styles.sectionHeading}>Why Business Hub?</h2>
          <div className={styles.featureGrid}>
            {[
              { icon: '⚡', title: 'Instant Payouts', desc: 'Withdraw directly to M-Pesa or PayPal. No waiting, no delays.' },
              { icon: '📱', title: 'Mobile First', desc: 'Designed for mobile. Complete tasks anywhere, anytime.' },
              { icon: '🎁', title: 'KSh 100 Bonus', desc: 'Every new member gets a KSh 100 signup bonus on joining.' },
              { icon: '🔒', title: 'Secure Platform', desc: 'Bank-grade encryption and secure payment processing.' },
              { icon: '📈', title: 'Grow Your Earnings', desc: 'Upgrade your plan to unlock higher-paying tasks.' },
              { icon: '🌍', title: 'Work Remotely', desc: 'No commute, no office. Work from anywhere in Kenya.' },
            ].map((feat) => (
              <div key={feat.title} className={styles.featureCard}>
                <span className={styles.featureIcon}>{feat.icon}</span>
                <h3 className={styles.featureTitle}>{feat.title}</h3>
                <p className={styles.featureDesc}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaBox}>
            <div className={styles.ctaGlow} />
            <h2 className={styles.ctaTitle}>Ready to start earning?</h2>
            <p className={styles.ctaDesc}>Join thousands of Kenyans earning with Business Hub</p>

            <div className={styles.termsRow}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => { setAgreed(e.target.checked); setError('') }}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxCustom}>{agreed && '✓'}</span>
                <span className={styles.termsText}>
                  I agree to the{' '}
                  <a href="/terms" className={styles.termsLink}>Terms of Service</a>
                  {' '}and{' '}
                  <a href="/privacy" className={styles.termsLink}>Privacy Policy</a>
                </span>
              </label>
            </div>

            {error && <p className={styles.errorMsg}>{error}</p>}

            <div className={styles.ctaBtns}>
              <button className="btn-primary" onClick={handleCreateAccount} style={{ padding: '16px 36px', fontSize: '1rem' }}>
                Create Account — It's Free
              </button>
              <button className="btn-secondary" onClick={() => router.push('/auth/signin')} style={{ padding: '16px 36px', fontSize: '1rem' }}>
                Already have an account? Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerInner}>
            <div className={styles.footerLogo}>
              <span className={styles.logoIcon}>◈</span>
              <span>Business Hub</span>
            </div>
            <p className={styles.copyright}>© {new Date().getFullYear()} Business Hub. All rights reserved.</p>
            <div className={styles.footerLinks}>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
              <a href="/support">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
