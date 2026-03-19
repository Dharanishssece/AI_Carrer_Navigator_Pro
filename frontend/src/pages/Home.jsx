import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const ROTATING_WORDS = ['Career Success.', 'Dream Company.', 'Right Decision.', 'Future Path.']

const FEATURES = [
  { icon: '🤖', color: '#EEF2FF', iconColor: '#4F46E5', title: 'ML Prediction', desc: 'Logistic Regression model trained on 500+ real-world career profiles.' },
  { icon: '📊', color: '#ECFEFF', iconColor: '#06B6D4', title: 'Real Market Data', desc: 'Skill demand % sourced from Stack Overflow, Kaggle & LinkedIn trends.' },
  { icon: '🧪', color: '#F5F3FF', iconColor: '#8B5CF6', title: 'Skill Assessment', desc: 'MCQ-based skill evaluation for 8 core tech skills with instant scoring.' },
  { icon: '🗺️', color: '#F0FDF4', iconColor: '#22C55E', title: 'Day-Wise Roadmap', desc: '6-week personalized plan tailored to your dream company.' },
  { icon: '⚠️', color: '#FFFBEB', iconColor: '#F59E0B', title: 'Risk Detection', desc: 'Career risk score with actionable alternative suggestions.' },
  { icon: '📈', color: '#FFF1F2', iconColor: '#EF4444', title: 'Progress Tracker', desc: 'Daily study logging with visual streak counter and bar chart.' },
]

const STATS = [
  { value: '120K+', label: 'Jobs Analyzed' },
  { value: '20+',   label: 'Skills Tracked' },
  { value: '8',     label: 'Career Paths' },
  { value: '95%',   label: 'Accuracy' },
]

function AnimatedCounter({ target }) {
  const [count, setCount] = useState(0)
  const num = parseInt(target.replace(/\D/g, ''))
  useEffect(() => {
    const step = num / 60
    let c = 0
    const t = setInterval(() => {
      c = Math.min(c + step, num)
      setCount(Math.floor(c))
      if (c >= num) clearInterval(t)
    }, 20)
    return () => clearInterval(t)
  }, [num])
  return <>{count}{target.includes('+') ? '+' : target.includes('%') ? '%' : ''}</>
}

const DASHBOARD_PREVIEW = [
  { label: 'Success Score', val: '78%', trend: '↑', color: '#4F46E5' },
  { label: 'Risk Level', val: 'Low', trend: '↓', color: '#22C55E' },
  { label: 'Skills Matched', val: '5/8', trend: '', color: '#06B6D4' },
  { label: 'Time to Ready', val: '16 wks', trend: '', color: '#8B5CF6' },
]

export default function Home() {
  const navigate = useNavigate()
  const [wordIdx, setWordIdx] = useState(0)
  const [vis, setVis] = useState(true)

  useEffect(() => {
    const t = setInterval(() => {
      setVis(false)
      setTimeout(() => { setWordIdx(p => (p + 1) % ROTATING_WORDS.length); setVis(true) }, 300)
    }, 2800)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 60 }}>

      {/* ── HERO ─────────────────────────────────── */}
      <section style={{ paddingTop: 72, paddingBottom: 80 }}>
        <div className="container" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              {/* Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 mb-6"
                style={{
                  background: 'var(--primary-light)',
                  border: '1px solid #C7D2FE',
                  borderRadius: 100,
                  padding: '5px 14px',
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--primary)',
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
                AI-Powered Career Intelligence
              </motion.div>

              <h1 style={{ fontSize: 'clamp(32px, 5vw, 54px)', fontWeight: 800, lineHeight: 1.15, marginBottom: 12, color: 'var(--text-heading)', fontFamily: 'Poppins' }}>
                Don't choose <span className="gradient-text">blindly.</span>
                <br />
                Predict your{' '}
                <motion.span
                  key={wordIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: vis ? 1 : 0, y: vis ? 0 : -6 }}
                  className="gradient-text"
                >
                  {ROTATING_WORDS[wordIdx]}
                </motion.span>
              </h1>

              <p style={{ fontSize: 16, color: 'var(--text-sub)', lineHeight: 1.7, maxWidth: 480, marginBottom: 32 }}>
                The first platform that combines <strong style={{ color: 'var(--primary)' }}>ML prediction</strong>,
                {' '}<strong style={{ color: 'var(--accent)' }}>real market data</strong>, and
                {' '}<strong style={{ color: 'var(--secondary)' }}>skill assessment</strong> to
                tell you exactly how likely you are to succeed.
              </p>

              <div className="flex gap-3 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/input')}
                  className="btn btn-primary"
                  style={{ fontSize: 15, padding: '12px 28px' }}
                >
                  🚀 Predict My Career
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate('/input')}
                  className="btn btn-secondary"
                  style={{ fontSize: 15, padding: '12px 28px' }}
                >
                  View Demo →
                </motion.button>
              </div>
            </motion.div>

            {/* Right – Dashboard Preview Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex-1 w-full max-w-md float-anim"
            >
              <div className="card" style={{ padding: 24, boxShadow: 'var(--shadow-xl)' }}>
                {/* Mini Navbar */}
                <div className="flex items-center gap-2 mb-4">
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E' }} />
                  <div style={{ flex: 1, height: 6, borderRadius: 4, background: 'var(--bg-alt)', marginLeft: 8 }} />
                </div>
                {/* Metric grid */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  {DASHBOARD_PREVIEW.map(m => (
                    <div key={m.label} className="card" style={{ padding: '14px 16px', borderRadius: 12 }}>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 500 }}>{m.label}</div>
                      <div style={{ fontSize: 22, fontWeight: 800, color: m.color, fontFamily: 'Poppins', lineHeight: 1 }}>{m.val}</div>
                      {m.trend && <div style={{ fontSize: 11, color: m.trend === '↑' ? 'var(--success)' : 'var(--danger)', marginTop: 4 }}>{m.trend} vs last week</div>}
                    </div>
                  ))}
                </div>
                {/* Progress bars */}
                {[
                  { label: 'JavaScript', pct: 85, color: 'var(--primary)' },
                  { label: 'Python', pct: 62, color: 'var(--accent)' },
                  { label: 'SQL', pct: 74, color: 'var(--secondary)' },
                ].map(s => (
                  <div key={s.label} className="mb-3">
                    <div className="flex justify-between" style={{ fontSize: 12, color: 'var(--text-sub)', marginBottom: 5 }}>
                      <span>{s.label}</span><span style={{ color: s.color, fontWeight: 600 }}>{s.pct}%</span>
                    </div>
                    <div className="progress-track">
                      <motion.div
                        className="progress-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${s.pct}%` }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                        style={{ background: s.color }}
                      />
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-2 mt-4 p-3 rounded-xl" style={{ background: 'var(--primary-light)', border: '1px solid #C7D2FE' }}>
                  <span style={{ fontSize: 18 }}>🎯</span>
                  <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 500 }}>Target: Google SWE · 25 LPA</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center gap-12 flex-wrap mt-16"
          >
            {STATS.map((s, i) => (
              <div key={i} className="text-center">
                <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)', fontFamily: 'Poppins' }}>
                  <AnimatedCounter target={s.value} />
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Divider */}
      <hr className="divider" style={{ maxWidth: 1100, margin: '0 auto' }} />

      {/* ── FEATURES ─────────────────────────────── */}
      <section className="section">
        <div className="container" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 10 }}>
              Everything you need to <span className="gradient-text">decide right</span>
            </h2>
            <p style={{ color: 'var(--text-sub)', fontSize: 15 }}>12 features powered by real data and machine learning</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="card card-hover"
                style={{ padding: 24 }}
              >
                <div
                  className="icon-wrap mb-4"
                  style={{ background: f.color, color: f.iconColor, width: 44, height: 44, borderRadius: 12, fontSize: 20 }}
                >
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 6, color: 'var(--text-heading)' }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-sub)', lineHeight: 1.6 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section style={{ paddingBottom: 80 }}>
        <div className="container" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              background: 'linear-gradient(135deg, #4F46E5, #8B5CF6)',
              borderRadius: 20,
              padding: '56px 40px',
              textAlign: 'center',
            }}
          >
            <h2 style={{ fontSize: 30, fontWeight: 800, color: '#fff', marginBottom: 12 }}>
              Your dream company is waiting.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 15, marginBottom: 28 }}>
              Get your ML-powered career prediction in under 5 minutes. No signup required.
            </p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate('/input')}
              style={{
                background: '#fff',
                color: 'var(--primary)',
                fontSize: 15,
                fontWeight: 700,
                padding: '13px 32px',
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              }}
            >
              🚀 Start Free Analysis
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', textAlign: 'center', padding: '20px 24px', fontSize: 12, color: 'var(--text-muted)' }}>
        AI Career Navigator Pro · Data: Stack Overflow Survey · Kaggle Job Skills · LinkedIn Trends 2024
      </footer>
    </div>
  )
}
