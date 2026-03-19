import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { CAREERS } from '../data/careers'
import { calculateSuccess } from '../utils/calculateSuccess'
import { analyzeSkillGap } from '../utils/skillGap'
import { getRiskLevel } from '../utils/riskLogic'

export default function CareerComparison({ userSkills = [], studyHours = 4, interestLevel = 5 }) {
  const [selected, setSelected] = useState(['Software Developer', 'Data Scientist', 'UI/UX Designer'])

  const toggle = (name) => {
    setSelected(prev =>
      prev.includes(name)
        ? prev.length > 1 ? prev.filter(c => c !== name) : prev
        : prev.length < 3 ? [...prev, name] : prev
    )
  }

  const COLORS = ['var(--primary)', 'var(--accent)', 'var(--secondary)']

  const data = selected.map((name, i) => {
    const career = CAREERS.find(c => c.name === name)
    const gap = analyzeSkillGap(userSkills, name)
    const success = calculateSuccess({ skillScore: gap.matchRatio, studyHours, interestLevel })
    const risk = getRiskLevel(success)
    const difficulty = { Low: 30, Medium: 60, High: 90 }[career?.difficulty] || 60
    return { name, shortName: name.split(' ')[0], success, skillMatch: gap.matchRatio, difficulty, risk, riskColor: risk.color, color: COLORS[i], icon: career?.icon || '💼', avgSalary: career?.avgSalary || { min: 5, max: 15 }, timeToReady: career?.timeToReady || 12 }
  })

  const radarData = [
    { metric: 'Success', ...Object.fromEntries(data.map(d => [d.shortName, d.success])) },
    { metric: 'Skill Fit', ...Object.fromEntries(data.map(d => [d.shortName, d.skillMatch])) },
    { metric: 'Ease', ...Object.fromEntries(data.map(d => [d.shortName, 100 - d.difficulty])) },
    { metric: 'Salary', ...Object.fromEntries(data.map(d => [d.shortName, Math.min(d.avgSalary.max * 3, 100)])) },
    { metric: 'Speed', ...Object.fromEntries(data.map(d => [d.shortName, Math.max(100 - d.timeToReady * 4, 10)])) },
  ]

  const best = [...data].sort((a, b) => b.success - a.success)[0]

  return (
    <div className="space-y-5">
      {/* Selector */}
      <div className="card" style={{ padding: 20 }}>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Select up to 3 careers to compare</p>
        <div className="flex flex-wrap gap-2">
          {CAREERS.map(c => {
            const isSelected = selected.includes(c.name)
            return (
              <motion.button key={c.id} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                onClick={() => toggle(c.name)}
                className={`chip ${isSelected ? 'chip-active' : ''}`}>
                {c.icon} {c.name}
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.map((career, i) => {
          const isBest = career.name === best.name
          return (
            <motion.div key={career.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card card-hover"
              style={{ padding: 20, border: isBest ? `1.5px solid var(--primary)` : '1px solid var(--border)', position: 'relative' }}>
              {isBest && (
                <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)' }}>
                  <span className="badge badge-primary" style={{ fontSize: 11, fontWeight: 700 }}>⭐ Best Match</span>
                </div>
              )}
              <div className="flex items-center gap-2 mb-4" style={{ marginTop: isBest ? 8 : 0 }}>
                <span style={{ fontSize: 22 }}>{career.icon}</span>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-heading)' }}>{career.name}</div>
                  <span className="badge" style={{ background: `${career.riskColor}15`, color: career.riskColor, fontSize: 10 }}>{career.risk.level} Risk</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Success Rate', val: career.success, suffix: '%', color: career.color },
                  { label: 'Skill Match', val: career.skillMatch, suffix: '%', color: 'var(--accent)' },
                ].map(row => (
                  <div key={row.label}>
                    <div className="flex justify-between mb-1" style={{ fontSize: 12 }}>
                      <span style={{ color: 'var(--text-muted)' }}>{row.label}</span>
                      <span style={{ fontWeight: 700, color: row.color }}>{row.val}{row.suffix}</span>
                    </div>
                    <div className="progress-track">
                      <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${row.val}%` }} transition={{ duration: 1, delay: i * 0.1 }} style={{ background: row.color }} />
                    </div>
                  </div>
                ))}
                <div className="flex justify-between pt-1" style={{ fontSize: 12 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Avg. Salary</span>
                  <span style={{ fontWeight: 700, color: 'var(--success)' }}>{career.avgSalary.min}–{career.avgSalary.max} LPA</span>
                </div>
                <div className="flex justify-between" style={{ fontSize: 12 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Time to Ready</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-body)' }}>{career.timeToReady} weeks</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Radar Chart */}
      <div className="card" style={{ padding: 24 }}>
        <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>📡 Multi-Dimensional Comparison</h4>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="var(--border)" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            {data.map((d, i) => (
              <Radar key={d.shortName} name={d.name} dataKey={d.shortName} stroke={d.color} fill={d.color} fillOpacity={0.1} strokeWidth={2} />
            ))}
            <Legend wrapperStyle={{ fontSize: 12, color: 'var(--text-sub)' }} />
            <Tooltip contentStyle={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Verdict */}
      <div style={{ background: 'var(--primary-light)', border: '1px solid #C7D2FE', borderRadius: 12, padding: '14px 20px', textAlign: 'center' }}>
        <p style={{ fontSize: 13 }}>
          <span style={{ color: 'var(--text-sub)' }}>Best match for your current skills: </span>
          <strong style={{ color: 'var(--primary)' }}>{best.name}</strong>
          <span style={{ color: 'var(--text-sub)' }}> with </span>
          <strong style={{ color: 'var(--primary)' }}>{best.success}% success rate</strong>
        </p>
      </div>
    </div>
  )
}
