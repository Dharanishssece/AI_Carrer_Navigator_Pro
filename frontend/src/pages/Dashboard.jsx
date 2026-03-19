import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, ReferenceLine
} from 'recharts'
import { useApp } from '../context/AppContext'
import { analyzeSkillGap, getSkillScore, getSkillsMatchedCount } from '../utils/skillGap'
import { calculateSuccess, generateEffortData, getSuccessColor, getSuccessLabel, calculateImprovedScore } from '../utils/calculateSuccess'
import { getRiskLevel, getAlternativesFromSkills } from '../utils/riskLogic'
import { mlPredict, generateRoadmap as apiGenerateRoadmap } from '../services/api'
import { CAREERS } from '../data/careers'
import Roadmap from '../components/Roadmap'
import ProgressTracker from '../components/ProgressTracker'
import CareerComparison from '../components/CareerComparison'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'roadmap',  label: 'Roadmap' },
  { id: 'tracker',  label: 'Tracker' },
  { id: 'compare',  label: 'Compare' },
]

function AnimatedNumber({ to, suffix = '' }) {
  const [cur, setCur] = useState(0)
  useEffect(() => {
    const n = parseFloat(to)
    const step = n / 50
    let c = 0; const t = setInterval(() => { c = Math.min(c + step, n); setCur(Math.floor(c)); if (c >= n) clearInterval(t) }, 20)
    return () => clearInterval(t)
  }, [to])
  return <>{cur}{suffix}</>
}

function ScoreRing({ score, color, size = 100 }) {
  const r = (size / 2) - 10
  const circ = 2 * Math.PI * r
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg-alt)" strokeWidth="7" />
      <motion.circle
        cx={size/2} cy={size/2} r={r} fill="none"
        stroke={color} strokeWidth="7" strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: circ - (score / 100) * circ }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
      />
    </svg>
  )
}

function MetricCard({ label, value, suffix = '', subtext, color = 'var(--primary)', trend, icon }) {
  return (
    <div className="card card-hover" style={{ padding: '20px 24px' }}>
      <div className="flex items-start justify-between">
        <div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>{label}</p>
          <div className="metric-num" style={{ color }}><AnimatedNumber to={value} suffix={suffix} /></div>
          {subtext && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{subtext}</p>}
        </div>
        <div style={{ fontSize: 24 }}>{icon}</div>
      </div>
      {trend && (
        <p style={{ fontSize: 12, marginTop: 8, color: trend.startsWith('+') ? 'var(--success)' : 'var(--danger)', fontWeight: 500 }}>
          {trend}
        </p>
      )}
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { userProfile, assessmentResults, addNotification, setRoadmapData, roadmapData } = useApp()
  const [tab, setTab] = useState('overview')
  const [mlData, setMlData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [roadmapLoading, setRoadmapLoading] = useState(false)

  useEffect(() => {
    if (!userProfile) { navigate('/input'); return }
    fetchAll()
  }, [userProfile])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const skillScore = userProfile.skillScore ?? getSkillScore(assessmentResults) ?? 50
      const matched = getSkillsMatchedCount(userProfile.skills, userProfile.targetCareer)
      const res = await mlPredict({ skill_score: skillScore, study_hours: userProfile.studyHours, interest_level: userProfile.interestLevel, skills_matched: matched })
      setMlData(res.data.data)
    } catch {
      const s = userProfile.skillScore ?? 50
      const r = calculateSuccess({ skillScore: s, studyHours: userProfile.studyHours, interestLevel: userProfile.interestLevel })
      setMlData({ ml_prediction: r, rule_based_score: r, combined_score: r, ml_available: false })
    } finally { setLoading(false) }
    fetchRoadmap()
    addNotification({ type: 'success', message: '✅ Career analysis complete!' })
  }

  const fetchRoadmap = async () => {
    setRoadmapLoading(true)
    try {
      const gap = analyzeSkillGap(userProfile.skills, userProfile.targetCareer)
      const res = await apiGenerateRoadmap({ targetCareer: userProfile.targetCareer, dreamCompany: userProfile.dreamCompany, missingSkills: gap.missing, studyHours: userProfile.studyHours })
      setRoadmapData(res.data.data)
    } catch { setRoadmapData(null) } finally { setRoadmapLoading(false) }
  }

  if (!userProfile) return null

  const skillScore = userProfile.skillScore ?? getSkillScore(assessmentResults) ?? 50
  const ruleScore = mlData?.rule_based_score ?? calculateSuccess({ skillScore, studyHours: userProfile.studyHours, interestLevel: userProfile.interestLevel })
  const mlScore = mlData?.ml_prediction ?? ruleScore
  const combined = mlData?.combined_score ?? ruleScore
  const risk = getRiskLevel(combined)
  const gap = analyzeSkillGap(userProfile.skills, userProfile.targetCareer)
  const alternatives = getAlternativesFromSkills(userProfile.skills)
  const effortData = generateEffortData(skillScore, userProfile.interestLevel)
  const improved = calculateImprovedScore({ skillScore, studyHours: userProfile.studyHours, interestLevel: userProfile.interestLevel })
  const careerInfo = CAREERS.find(c => c.name === userProfile.targetCareer)

  const ChartTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div style={{ background: '#fff', border: '1px solid var(--border)', borderRadius: 10, padding: '10px 14px', boxShadow: 'var(--shadow-lg)', fontSize: 12 }}>
        <p style={{ fontWeight: 600, color: 'var(--text-heading)', marginBottom: 4 }}>{label}</p>
        <p style={{ color: 'var(--primary)' }}>Success: {payload[0]?.value}%</p>
      </div>
    )
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 60 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: 'var(--text-heading)' }}>Career Analysis Dashboard</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>
              {userProfile.dreamCompany} · {userProfile.targetCareer} · {userProfile.expectedSalary} LPA target
            </p>
          </div>
          <button onClick={() => navigate('/input')} className="btn btn-secondary" style={{ fontSize: 13 }}>← Re-analyze</button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ width: 40, height: 40, border: '3px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 16px' }} />
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Running ML prediction...</p>
          </div>
        ) : (
          <>
            {/* ── TABS ─────────────────────────────── */}
            <div className="flex" style={{ borderBottom: '1px solid var(--border)', marginBottom: 28 }}>
              {TABS.map(t => (
                <button key={t.id} onClick={() => setTab(t.id)}
                  style={{
                    padding: '10px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer', border: 'none', background: 'none',
                    color: tab === t.id ? 'var(--primary)' : 'var(--text-muted)',
                    borderBottom: tab === t.id ? '2px solid var(--primary)' : '2px solid transparent',
                    transition: 'all 0.2s', marginBottom: -1,
                  }}>
                  {t.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {/* ── OVERVIEW ─────────────────────── */}
              {tab === 'overview' && (
                <motion.div key="overview" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="space-y-6">

                  {/* Metric Cards */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <MetricCard label="Combined Score" value={combined} suffix="%" color={getSuccessColor(combined)} icon="🎯" trend={combined >= 70 ? '+Strong outlook' : combined >= 50 ? '~Average' : '-Needs work'} />
                    <MetricCard label="ML Prediction" value={Math.round(mlScore)} suffix="%" color="var(--primary)" icon="🤖" subtext={mlData?.ml_available ? 'From ML model' : 'Rule-based'} />
                    <MetricCard label="Rule-Based" value={Math.round(ruleScore)} suffix="%" color="var(--accent)" icon="📐" subtext="Formula score" />
                    <MetricCard label="Skill Match" value={gap.matchRatio} suffix="%" color="var(--secondary)" icon="🔍" subtext={`${gap.matched.length}/${gap.required.length} skills`} />
                  </div>

                  {/* Risk Banner */}
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="card flex items-center gap-4"
                    style={{ padding: '18px 24px', borderLeft: `4px solid ${risk.color}`, background: risk.bgColor, borderColor: risk.color }}
                  >
                    <span style={{ fontSize: 28 }}>{risk.icon}</span>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 3 }}>
                        {risk.level} Risk — {risk.message}
                      </h3>
                      <p style={{ fontSize: 13, color: 'var(--text-sub)' }}>{risk.action}</p>
                    </div>
                  </motion.div>

                  {/* Score Details + Skill Gap */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* Score Rings */}
                    <div className="card" style={{ padding: 24 }}>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 20 }}>Prediction Breakdown</h3>
                      <div className="flex justify-around items-center">
                        {[
                          { label: 'ML Model', score: Math.round(mlScore), color: 'var(--primary)' },
                          { label: 'Rule-Based', score: Math.round(ruleScore), color: 'var(--accent)' },
                          { label: 'Combined', score: Math.round(combined), color: getSuccessColor(combined) },
                        ].map(item => (
                          <div key={item.label} className="flex flex-col items-center gap-2">
                            <div style={{ position: 'relative', width: 90, height: 90 }}>
                              <ScoreRing score={item.score} color={item.color} size={90} />
                              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                                <span style={{ fontSize: 18, fontWeight: 800, color: item.color, fontFamily: 'Poppins', lineHeight: 1 }}>
                                  <AnimatedNumber to={item.score} suffix="%" />
                                </span>
                              </div>
                            </div>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{item.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skill Gap */}
                    <div className="card" style={{ padding: 24 }}>
                      <div className="flex items-center justify-between mb-4">
                        <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)' }}>Reality Gap Detector</h3>
                        <span className={`badge badge-${gap.gapLevel === 'Minimal' ? 'success' : gap.gapLevel === 'Moderate' ? 'primary' : 'danger'}`}>
                          {gap.gapLevel} Gap
                        </span>
                      </div>
                      <p style={{ fontSize: 13, color: 'var(--text-sub)', marginBottom: 14 }}>{gap.message}</p>
                      <div className="mb-4">
                        <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>✅ Matched Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {gap.matched.length > 0 ? gap.matched.map(s => (
                            <span key={s} className="badge badge-success">{s}</span>
                          )) : <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>None yet</span>}
                        </div>
                      </div>
                      <div>
                        <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>❌ Missing Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {gap.missing.slice(0, 5).map(s => (
                            <span key={s} className="badge badge-danger">{s}</span>
                          ))}
                          {gap.missing.length === 0 && <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 500 }}>All matched! 🎉</span>}
                        </div>
                        {gap.missing.length > 0 && (
                          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>💡 Improving these increases success by ~+{Math.min(gap.missing.length * 6, 30)}%</p>
                        )}
                      </div>
                      <div className="progress-track mt-4">
                        <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${gap.matchRatio}%` }} transition={{ duration: 1 }} style={{ background: 'linear-gradient(90deg, var(--primary), var(--secondary))' }} />
                      </div>
                      <div className="flex justify-between mt-1" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        <span>0%</span><span style={{ color: 'var(--primary)', fontWeight: 600 }}>{gap.matchRatio}% match</span><span>100%</span>
                      </div>
                    </div>
                  </div>

                  {/* Effort Chart + Simulation */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="card" style={{ padding: 24 }}>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 4 }}>📈 Effort vs Outcome</h3>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Success probability across different study hours</p>
                      <ResponsiveContainer width="100%" height={200}>
                        <AreaChart data={effortData}>
                          <defs>
                            <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.12} />
                              <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                          <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                          <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                          <Tooltip content={<ChartTooltip />} />
                          <ReferenceLine x={`${userProfile.studyHours}h/day`} stroke="var(--accent)" strokeDasharray="4 4" />
                          <Area type="monotone" dataKey="success" stroke="var(--primary)" fill="url(#ag)" strokeWidth={2.5} dot={false} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Simulation */}
                    <div className="card" style={{ padding: 24 }}>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 4 }}>🔮 Improvement Simulation</h3>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>What changes if you level up?</p>
                      <div className="space-y-4">
                        {[
                          { label: 'Current Success', val: combined, color: getSuccessColor(combined) },
                          { label: '+2 hrs/day study', val: calculateImprovedScore({ skillScore, studyHours: userProfile.studyHours, interestLevel: userProfile.interestLevel, extraHours: 2, extraSkills: 0 }), color: 'var(--primary)' },
                          { label: '+2 more skills', val: calculateImprovedScore({ skillScore, studyHours: userProfile.studyHours, interestLevel: userProfile.interestLevel, extraHours: 0, extraSkills: 2 }), color: 'var(--accent)' },
                          { label: 'Both combined', val: improved, color: 'var(--success)' },
                        ].map(row => (
                          <div key={row.label}>
                            <div className="flex justify-between mb-1" style={{ fontSize: 13 }}>
                              <span style={{ color: 'var(--text-sub)' }}>{row.label}</span>
                              <span style={{ fontWeight: 700, color: row.color }}>{row.val}%</span>
                            </div>
                            <div className="progress-track">
                              <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${row.val}%` }} transition={{ duration: 1 }} style={{ background: row.color }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Assessment Results */}
                  {Object.keys(assessmentResults).length > 0 && (
                    <div className="card" style={{ padding: 24 }}>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>🧪 Skill Assessment Results</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {Object.entries(assessmentResults).map(([skill, res]) => {
                          const c = res.level === 'Advanced' ? 'var(--success)' : res.level === 'Intermediate' ? 'var(--primary)' : 'var(--warning)'
                          return (
                            <div key={skill} style={{ padding: '16px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg)' }}>
                              <div className="flex justify-between items-center mb-3">
                                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-heading)' }}>{skill}</span>
                                <span className="badge" style={{ background: `${c}15`, color: c, fontWeight: 600 }}>{res.level}</span>
                              </div>
                              <div className="progress-track">
                                <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${res.score}%` }} transition={{ duration: 1 }} style={{ background: c }} />
                              </div>
                              <div className="flex justify-between mt-1" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                                <span>{res.correct}/{res.total} correct</span>
                                <span style={{ color: c, fontWeight: 600 }}>{res.score}%</span>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* Skill Demand */}
                  <div className="card" style={{ padding: 24 }}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)' }}>🔥 High Demand Skills</h3>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Stack Overflow · Kaggle · LinkedIn</span>
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
                      Skills required for {userProfile.targetCareer}
                    </p>
                    <div className="space-y-4">
                      {(gap.required || []).slice(0, 6).map((skill, i) => {
                        const has = gap.matched.includes(skill)
                        const demand = [79, 76, 71, 65, 59, 56][i] || 40
                        return (
                          <div key={skill}>
                            <div className="flex justify-between mb-1.5" style={{ fontSize: 13 }}>
                              <span className="flex items-center gap-2">
                                <span>{has ? '✅' : '❌'}</span>
                                <span style={{ color: 'var(--text-body)', fontWeight: 500 }}>{skill}</span>
                                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>· +{Math.round(demand * 0.55)}% success impact</span>
                              </span>
                              <span style={{ fontWeight: 600, color: has ? 'var(--success)' : 'var(--primary)' }}>{demand}%</span>
                            </div>
                            <div className="progress-track">
                              <motion.div className="progress-fill" initial={{ width: 0 }} animate={{ width: `${demand}%` }} transition={{ duration: 0.8, delay: i * 0.08 }} style={{ background: has ? 'var(--success)' : 'var(--primary)' }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Alternatives */}
                  <div className="card" style={{ padding: 24 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 16 }}>💡 Smart Alternative Suggestions</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {alternatives.map((alt, i) => {
                        const cd = CAREERS.find(c => c.name === alt.career)
                        return (
                          <motion.div key={alt.career} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                            className="card-hover flex items-center justify-between"
                            style={{ padding: '14px 16px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--bg)' }}>
                            <div className="flex items-center gap-3">
                              <span style={{ fontSize: 22 }}>{cd?.icon || '💼'}</span>
                              <div>
                                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-heading)' }}>{alt.career}</div>
                                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{alt.matched.length} skills match</div>
                              </div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary)', fontFamily: 'Poppins' }}>{alt.match}%</div>
                              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>match</div>
                            </div>
                          </motion.div>
                        )
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── ROADMAP ──────────────────────── */}
              {tab === 'roadmap' && (
                <motion.div key="roadmap" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {roadmapLoading
                    ? <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>Generating roadmap...</div>
                    : <Roadmap roadmapData={roadmapData} dreamCompany={userProfile.dreamCompany} targetCareer={userProfile.targetCareer} />}
                </motion.div>
              )}

              {/* ── TRACKER ──────────────────────── */}
              {tab === 'tracker' && (
                <motion.div key="tracker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <ProgressTracker studyTarget={userProfile.studyHours} />
                </motion.div>
              )}

              {/* ── COMPARE ──────────────────────── */}
              {tab === 'compare' && (
                <motion.div key="compare" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <CareerComparison userSkills={userProfile.skills} studyHours={userProfile.studyHours} interestLevel={userProfile.interestLevel} />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
