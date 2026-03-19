import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts'
import { useApp } from '../context/AppContext'

function calcStreak(arr) {
  let s = 0
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i].hoursStudied > 0) s++; else break
  }
  return s
}

export default function ProgressTracker({ studyTarget = 4 }) {
  const { progress, saveProgress } = useApp()
  const [hours, setHours] = useState('')
  const [logging, setLogging] = useState(false)

  const handleLog = () => {
    const h = parseFloat(hours)
    if (isNaN(h) || h <= 0) return
    setLogging(true)
    setTimeout(() => { saveProgress({ hoursStudied: h, targetHours: studyTarget }); setHours(''); setLogging(false) }, 400)
  }

  const chartData = progress.length > 0
    ? progress.slice(-7).map((p, i) => ({ day: p.date || `Day ${i + 1}`, actual: p.hoursStudied, target: studyTarget }))
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => ({ day: d, actual: 0, target: studyTarget }))

  const streak = calcStreak(progress)
  const avg = progress.length > 0 ? (progress.reduce((s, p) => s + p.hoursStudied, 0) / progress.length).toFixed(1) : 0
  const onTarget = progress.filter(p => p.hoursStudied >= studyTarget).length

  const ChartTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--shadow-lg)', fontSize: 12 }}>
        <p style={{ fontWeight: 600, color: 'var(--text-heading)', marginBottom: 4 }}>{label}</p>
        <p style={{ color: 'var(--primary)' }}>Actual: {payload[0]?.value}h</p>
        <p style={{ color: 'var(--accent)' }}>Target: {studyTarget}h</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Current Streak', value: `${streak} days`, icon: '🔥', color: '#F59E0B' },
          { label: 'Avg Hours', value: `${avg}h`, icon: '⏱️', color: 'var(--primary)' },
          { label: 'On Target', value: `${onTarget} days`, icon: '🎯', color: 'var(--success)' },
        ].map(stat => (
          <div key={stat.label} className="card text-center card-hover" style={{ padding: '18px 12px' }}>
            <div style={{ fontSize: 22, marginBottom: 6 }}>{stat.icon}</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: stat.color, fontFamily: 'Poppins' }}>{stat.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Log today */}
      <div className="card" style={{ padding: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>Log Today's Study Hours</h4>
        <div className="flex gap-3 items-center">
          <input
            type="number" min="0.5" max="12" step="0.5"
            value={hours} onChange={e => setHours(e.target.value)}
            placeholder="Hours studied today..."
            className="input flex-1"
          />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={handleLog} disabled={logging || !hours}
            className="btn btn-primary" style={{ padding: '10px 22px', opacity: (logging || !hours) ? 0.5 : 1 }}>
            {logging ? '✅' : 'Log'}
          </motion.button>
        </div>
        <input type="range" min="0.5" max="12" step="0.5" value={hours || 0} onChange={e => setHours(e.target.value)} className="mt-4" />
        <div className="flex justify-between mt-1" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          <span>0.5h</span>
          <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{hours || 0}h selected</span>
          <span>12h</span>
        </div>
      </div>

      {/* Bar chart */}
      <div className="card" style={{ padding: 24 }}>
        <div className="flex items-center justify-between mb-4">
          <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-heading)' }}>Study Hours vs Target</h4>
          <div className="flex gap-4" style={{ fontSize: 11 }}>
            <span className="flex items-center gap-1.5"><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--primary)', display: 'inline-block' }} />Actual</span>
            <span className="flex items-center gap-1.5"><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent)', display: 'inline-block' }} />Target</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 12]} />
            <Tooltip content={<ChartTooltip />} />
            <ReferenceLine y={studyTarget} stroke="var(--accent)" strokeDasharray="4 4" strokeOpacity={0.7} />
            <Bar dataKey="actual" fill="var(--primary)" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Motivation */}
      <div style={{ background: streak >= 7 ? 'var(--success-bg)' : streak >= 3 ? 'var(--primary-light)' : 'var(--bg-alt)', borderRadius: 12, padding: '14px 20px', border: `1px solid ${streak >= 7 ? '#BBF7D0' : streak >= 3 ? '#C7D2FE' : 'var(--border)'}`, textAlign: 'center', fontSize: 13, fontWeight: 500, color: streak >= 7 ? 'var(--success)' : streak >= 3 ? 'var(--primary)' : 'var(--text-sub)' }}>
        {streak >= 7 ? '🔥 Amazing 7-day streak! Nothing can stop you!' : streak >= 3 ? `⚡ ${streak}-day streak! Keep it going!` : `💪 Hit ${studyTarget}h today to start your streak!`}
      </div>
    </div>
  )
}
