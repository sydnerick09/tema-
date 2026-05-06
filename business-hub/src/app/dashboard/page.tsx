'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import styles from './dashboard.module.css'

interface Task {
  id: string; title: string; description: string; reward: number; category: string; isFree: boolean; order: number
}
interface User {
  username: string; walletBalance: number; isPremium: boolean; phone: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set())
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [taskResponse, setTaskResponse] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [displayBalance, setDisplayBalance] = useState(0)
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState('')

  const fetchData = useCallback(async () => {
    try {
      const [uRes, tRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/tasks'),
      ])
      if (uRes.status === 401) { router.push('/auth/signin'); return }
      const userData = await uRes.json()
      const taskData = await tRes.json()
      setUser(userData.user)
      setTasks(taskData.tasks || [])
      setCompletedIds(new Set(taskData.completedIds || []))
    } catch {
      router.push('/auth/signin')
    } finally {
      setLoading(false)
    }
  }, [router])

  useEffect(() => { fetchData() }, [fetchData])

  useEffect(() => {
    if (!user) return
    const target = user.walletBalance
    const duration = 1000
    const start = Date.now()
    const startVal = 0
    const timer = setInterval(() => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayBalance(Math.round(startVal + (target - startVal) * eased))
      if (progress >= 1) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [user?.walletBalance])

  const handleSubmitTask = async () => {
    if (!activeTask || !taskResponse.trim()) return
    setSubmitting(true)
    try {
      const res = await fetch('/api/submit-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId: activeTask.id, response: taskResponse }),
      })
      const data = await res.json()
      if (res.ok) {
        setCompletedIds(prev => new Set([...prev, activeTask.id]))
        setUser(prev => prev ? { ...prev, walletBalance: data.newBalance } : null)
        setNotification(`+KSh ${activeTask.reward} earned!`)
        setTimeout(() => setNotification(''), 3000)
        setActiveTask(null)
        setTaskResponse('')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/')
  }

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className={styles.spinner} />
      </div>
    )
  }

  if (!user) return null

  const freeCompleted = tasks.filter(t => t.isFree && completedIds.has(t.id)).length

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>◈</span>
            <span>Business Hub</span>
          </div>
          <nav className={styles.nav}>
            {[
              { icon: '📊', label: 'Dashboard', active: true },
              { icon: '📋', label: 'My Tasks' },
              { icon: '💳', label: 'Upgrade', onClick: () => router.push('/upgrade') },
              { icon: '💰', label: 'Withdraw' },
            ].map((item) => (
              <button
                key={item.label}
                className={`${styles.navItem} ${item.active ? styles.navItemActive : ''}`}
                onClick={item.onClick}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout}>← Logout</button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <h1 className={styles.greeting}>Hello, {user.username} 👋</h1>
            <p className={styles.subGreeting}>Complete tasks and grow your balance</p>
          </div>
          <div className={styles.walletCard}>
            <span className={styles.walletLabel}>Wallet Balance</span>
            <span className={styles.walletBalance}>KSh {displayBalance.toLocaleString()}</span>
            <button className={styles.withdrawBtn} onClick={() => router.push('/upgrade')}>Withdraw</button>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          {[
            { label: 'Tasks Available', value: tasks.length, icon: '📋' },
            { label: 'Completed', value: completedIds.size, icon: '✅' },
            { label: 'Total Earned', value: `KSh ${user.walletBalance}`, icon: '💰' },
            { label: 'Plan', value: user.isPremium ? 'Premium' : 'Free', icon: '⭐' },
          ].map((stat) => (
            <div key={stat.label} className={styles.statCard}>
              <span className={styles.statIcon}>{stat.icon}</span>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Upgrade banner */}
        {!user.isPremium && (
          <div className={styles.upgradeBanner}>
            <div>
              <p className={styles.upgradeTitle}>🔒 Unlock all 50 tasks</p>
              <p className={styles.upgradeDesc}>You've completed your free task. Upgrade to access all tasks and earn up to KSh 4,000!</p>
            </div>
            <button className="btn-primary" onClick={() => router.push('/upgrade')} style={{ flexShrink: 0, padding: '12px 24px' }}>
              Upgrade Now
            </button>
          </div>
        )}

        {/* Notification */}
        {notification && (
          <div className={styles.notification}>{notification}</div>
        )}

        {/* Tasks Grid */}
        <h2 className={styles.tasksTitle}>Your Task Queue</h2>
        <div className={styles.tasksGrid}>
          {tasks.map((task) => {
            const isCompleted = completedIds.has(task.id)
            const isLocked = !user.isPremium && !task.isFree
            const isFreeUsed = task.isFree && freeCompleted >= 1 && !isCompleted

            return (
              <div key={task.id} className={`${styles.taskCard} ${isCompleted ? styles.taskCompleted : ''} ${isLocked || isFreeUsed ? styles.taskLocked : ''}`}>
                <div className={styles.taskHeader}>
                  <span className={styles.taskCategory}>{task.category}</span>
                  <span className={styles.taskReward}>KSh {task.reward}</span>
                </div>
                <h3 className={styles.taskTitle}>{task.title}</h3>
                <p className={styles.taskDesc}>{task.description}</p>
                <div className={styles.taskFooter}>
                  {isCompleted ? (
                    <span className={styles.taskDone}>✅ Completed</span>
                  ) : isLocked || isFreeUsed ? (
                    <button className={styles.lockBtn} onClick={() => router.push('/upgrade')}>
                      🔒 Upgrade Required
                    </button>
                  ) : (
                    <button className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.875rem' }} onClick={() => setActiveTask(task)}>
                      Start Task
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </main>

      {/* Task Modal */}
      {activeTask && (
        <div className={styles.modalOverlay} onClick={(e) => { if (e.target === e.currentTarget) setActiveTask(null) }}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>{activeTask.title}</h2>
              <button className={styles.modalClose} onClick={() => setActiveTask(null)}>✕</button>
            </div>
            <p className={styles.modalDesc}>{activeTask.description}</p>
            <div className={styles.modalReward}>
              Reward: <strong>KSh {activeTask.reward}</strong>
            </div>
            <label className={styles.responseLabel}>Your Response</label>
            <textarea
              className={`input-field ${styles.textarea}`}
              placeholder="Type your answer here..."
              value={taskResponse}
              onChange={(e) => setTaskResponse(e.target.value)}
              rows={5}
            />
            <div className={styles.modalActions}>
              <button className="btn-secondary" onClick={() => setActiveTask(null)} style={{ padding: '12px 24px' }}>Cancel</button>
              <button className="btn-primary" onClick={handleSubmitTask} disabled={submitting || !taskResponse.trim()} style={{ padding: '12px 24px' }}>
                {submitting ? 'Submitting...' : 'Submit & Earn'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
