import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'

const FALLBACK_ROADMAP = (career, company, missingSkills, studyHours) => ({
  targetCareer: career,
  dreamCompany: company,
  totalWeeks: 6,
  weeks: [
    {
      week: 1, title: 'Foundation & Setup',
      days: [
        { day: 'Mon', tasks: [`Set up your ${career} dev environment`, 'Create a GitHub account and pin it'] },
        { day: 'Tue', tasks: [`Study ${missingSkills[0] || 'core fundamentals'} basics (2h)`, 'Watch intro videos'] },
        { day: 'Wed', tasks: ['Practice 3 beginner exercises', 'Join relevant Discord communities'] },
        { day: 'Thu', tasks: [`Deep dive: ${missingSkills[1] || 'algorithms'}`, 'Read official docs'] },
        { day: 'Fri', tasks: ['Build a small proof-of-concept project', 'Commit to GitHub'] },
        { day: 'Sat', tasks: ['Review week 1 concepts', 'Write a learning journal entry'] },
      ]
    },
    {
      week: 2, title: 'Core Skill Building',
      days: [
        { day: 'Mon', tasks: [`Deep dive: ${missingSkills[0] || 'core skill 1'} (intermediate)`, 'Solve 2 problems'] },
        { day: 'Tue', tasks: ['Build a mini project using new skills', 'Push to GitHub'] },
        { day: 'Wed', tasks: [`Study ${missingSkills[2] || 'advanced topic'}`, 'Watch tutorials'] },
        { day: 'Thu', tasks: ['Code review practice', 'Read clean code principles'] },
        { day: 'Fri', tasks: ['Complete a small project end-to-end', 'Write README'] },
        { day: 'Sat', tasks: ['Summarize learnings', 'Plan week 3 goals'] },
      ]
    },
    {
      week: 3, title: 'Projects & Portfolio',
      days: [
        { day: 'Mon', tasks: ['Start Portfolio Project #1', 'Design architecture first'] },
        { day: 'Tue', tasks: ['Implement core features', 'Write clean, commented code'] },
        { day: 'Wed', tasks: ['Add tests and handle edge cases', 'Peer code review'] },
        { day: 'Thu', tasks: ['Deploy project (Vercel/Heroku/GitHub Pages)', 'Update portfolio'] },
        { day: 'Fri', tasks: ['Mock interview practice (30 min)', 'LeetCode easy x2'] },
        { day: 'Sat', tasks: ['Rest + light review', 'Update LinkedIn'] },
      ]
    },
    {
      week: 4, title: 'Company-Specific Prep',
      days: [
        { day: 'Mon', tasks: [`Research ${company} engineering blog`, 'Study their tech stack'] },
        { day: 'Tue', tasks: ['LeetCode medium x3', 'System design basics'] },
        { day: 'Wed', tasks: ['Behavioral interview prep (STAR method)', 'Record yourself answering'] },
        { day: 'Thu', tasks: [`Mock technical interview for ${career} role`, 'Review feedback'] },
        { day: 'Fri', tasks: ['Build project using their exact stack', 'Write case study'] },
        { day: 'Sat', tasks: ['Full review day', 'Update resume with new projects'] },
      ]
    },
    {
      week: 5, title: 'Interview Readiness',
      days: [
        { day: 'Mon', tasks: ['Full mock technical interview (1h)', 'Review common interview questions'] },
        { day: 'Tue', tasks: ['LeetCode hard x1 + medium x2', 'Time yourself strictly'] },
        { day: 'Wed', tasks: ['System design interview practice', 'Draw diagrams + explain'] },
        { day: 'Thu', tasks: ['Portfolio project polishing', 'Accessibility + performance check'] },
        { day: 'Fri', tasks: ['Application prep: tailor resume for target role', 'Write cover letter draft'] },
        { day: 'Sat', tasks: ['Rest day – light review only', 'Mindset prep'] },
      ]
    },
    {
      week: 6, title: 'Apply & Final Push',
      days: [
        { day: 'Mon', tasks: [`Apply to ${company} + 3 similar companies`, 'Track in a spreadsheet'] },
        { day: 'Tue', tasks: ['Reach out to ${company} employees on LinkedIn', 'Request informational interviews'] },
        { day: 'Wed', tasks: ['Continue LeetCode daily (maintain streak)', 'Revise DS&A shortcuts'] },
        { day: 'Thu', tasks: ['Follow up on applications sent', 'Practice online assessments'] },
        { day: 'Fri', tasks: ['Final portfolio review', 'Update all social links'] },
        { day: 'Sat', tasks: ['Celebrate your journey! You are ready 🎉', 'Plan continuous learning'] },
      ]
    },
  ]
})

export default function Roadmap({ roadmapData, dreamCompany, targetCareer }) {
  const { userProfile, progress } = useApp()
  const [expanded, setExpanded] = useState(0)
  const [checked, setChecked] = useState({})
  const missingSkills = []
  const roadmap = roadmapData || FALLBACK_ROADMAP(targetCareer || 'Software Developer', dreamCompany || 'Google', missingSkills, userProfile?.studyHours || 4)

  const toggleTask = (weekIdx, dayIdx, taskIdx) => {
    const key = `${weekIdx}-${dayIdx}-${taskIdx}`
    setChecked(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const getWeekProgress = (weekIdx) => {
    const week = roadmap.weeks[weekIdx]
    if (!week) return 0
    const total = week.days.reduce((s, d) => s + d.tasks.length, 0)
    const done = week.days.reduce((s, d, dIdx) => s + d.tasks.filter((_, tIdx) => checked[`${weekIdx}-${dIdx}-${tIdx}`]).length, 0)
    return total > 0 ? Math.round((done / total) * 100) : 0
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="card" style={{ padding: '18px 24px' }}>
        <div className="flex items-center justify-between">
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 800, color: 'var(--text-heading)', marginBottom: 2 }}>
              6-Week Roadmap to {dreamCompany || 'Your Dream Company'}
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Target: {targetCareer} · Click tasks to mark complete</p>
          </div>
          <span className="badge badge-primary">{roadmap.totalWeeks || 6} Weeks</span>
        </div>
        {/* Overall progress */}
        <div className="mt-4">
          <div className="flex justify-between mb-1.5" style={{ fontSize: 12 }}>
            <span style={{ color: 'var(--text-muted)' }}>Overall Progress</span>
            <span style={{ color: 'var(--primary)', fontWeight: 600 }}>
              {Math.round(roadmap.weeks.reduce((s, _, i) => s + getWeekProgress(i), 0) / roadmap.weeks.length)}%
            </span>
          </div>
          <div className="progress-track">
            <motion.div className="progress-fill" style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))', width: `${Math.round(roadmap.weeks.reduce((s, _, i) => s + getWeekProgress(i), 0) / roadmap.weeks.length)}%` }} />
          </div>
        </div>
      </div>

      {/* Weeks */}
      {roadmap.weeks.map((week, wIdx) => {
        const pct = getWeekProgress(wIdx)
        const isOpen = expanded === wIdx
        return (
          <div key={wIdx} className="card overflow-hidden">
            {/* Week header */}
            <button
              onClick={() => setExpanded(isOpen ? -1 : wIdx)}
              className="w-full flex items-center justify-between"
              style={{ padding: '16px 20px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
            >
              <div className="flex items-center gap-3">
                <div style={{
                  width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: pct === 100 ? 'var(--success-bg)' : 'var(--primary-light)',
                  color: pct === 100 ? 'var(--success)' : 'var(--primary)', fontWeight: 800, fontSize: 13
                }}>
                  {pct === 100 ? '✓' : wIdx + 1}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-heading)' }}>Week {week.week}: {week.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{week.days.length} days</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: pct === 100 ? 'var(--success)' : 'var(--primary)' }}>{pct}%</div>
                  <div className="progress-track" style={{ width: 64, marginTop: 4 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: pct === 100 ? 'var(--success)' : 'var(--primary)' }} />
                  </div>
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-muted)', transition: 'transform 0.3s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0)' }}>▼</span>
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ borderTop: '1px solid var(--border)' }}
                >
                  <div style={{ padding: '16px 20px' }}>
                    {/* Timeline */}
                    <div className="relative">
                      {week.days.map((day, dIdx) => (
                        <div key={dIdx} className="flex gap-4 mb-5 last:mb-0">
                          {/* Timeline line */}
                          <div className="flex flex-col items-center" style={{ width: 24, flexShrink: 0 }}>
                            <div className="timeline-dot" />
                            {dIdx < week.days.length - 1 && (
                              <div style={{ width: 2, flex: 1, background: 'var(--border)', marginTop: 6 }} />
                            )}
                          </div>
                          <div className="flex-1 pb-1">
                            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{day.day}</div>
                            <div className="space-y-2">
                              {day.tasks.map((task, tIdx) => {
                                const key = `${wIdx}-${dIdx}-${tIdx}`
                                const done = checked[key]
                                return (
                                  <motion.div
                                    key={tIdx}
                                    whileHover={{ x: 2 }}
                                    className="flex items-start gap-2 cursor-pointer"
                                    onClick={() => toggleTask(wIdx, dIdx, tIdx)}
                                  >
                                    <div style={{
                                      width: 18, height: 18, borderRadius: 4, border: `1.5px solid ${done ? 'var(--success)' : 'var(--border)'}`,
                                      background: done ? 'var(--success)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                      flexShrink: 0, marginTop: 1, fontSize: 10, color: '#fff', transition: 'all 0.2s'
                                    }}>
                                      {done ? '✓' : ''}
                                    </div>
                                    <span style={{ fontSize: 13, color: done ? 'var(--text-muted)' : 'var(--text-body)', textDecoration: done ? 'line-through' : 'none', lineHeight: 1.5, transition: 'all 0.2s' }}>
                                      {task}
                                    </span>
                                  </motion.div>
                                )
                              })}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
