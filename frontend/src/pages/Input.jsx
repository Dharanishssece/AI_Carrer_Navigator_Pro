import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'
import SkillAssessment from '../components/SkillAssessment'
import { ALL_SKILLS, TOP_COMPANIES, CAREERS } from '../data/careers'
import { getSkillScore } from '../utils/skillGap'

const ASSESSMENT_SKILLS = ['JavaScript', 'Python', 'React', 'SQL', 'Machine Learning', 'Data Analysis', 'Docker', 'Figma']
const STEPS = ['Company & Career', 'Your Skills', 'Study Profile', 'Assessment']

export default function Input() {
  const navigate = useNavigate()
  const { setUserProfile, assessmentResults, setAssessmentResults, addNotification } = useApp()
  const [step, setStep] = useState(0)
  const [dreamCompany, setDreamCompany] = useState('')
  const [customCompany, setCustomCompany] = useState('')
  const [expectedSalary, setExpectedSalary] = useState(15)
  const [targetCareer, setTargetCareer] = useState('Software Developer')
  const [customCareer, setCustomCareer] = useState('')
  const [knowSkills, setKnowSkills] = useState(null)
  const [selectedSkills, setSelectedSkills] = useState([])
  const [studyHours, setStudyHours] = useState(4)
  const [interestLevel, setInterestLevel] = useState(7)
  const [assessmentQueue, setAssessmentQueue] = useState([])
  const [currentAssessment, setCurrentAssessment] = useState(0)
  const [assessmentsDone, setAssessmentsDone] = useState(false)

  const finalCompany = dreamCompany === 'Other' ? customCompany : dreamCompany
  const finalCareer = targetCareer === 'Other' ? customCareer : targetCareer
  const toggleSkill = s => setSelectedSkills(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s])

  const handleNext = () => {
    if (step === 1 && knowSkills === false) {
      const careerData = CAREERS.find(c => c.name === targetCareer)
      const toAssess = (careerData?.requiredSkills || []).filter(s => ASSESSMENT_SKILLS.includes(s)).slice(0, 2)
      setAssessmentQueue(toAssess.length > 0 ? toAssess : ASSESSMENT_SKILLS.slice(0, 2))
      setCurrentAssessment(0)
      setStep(3)
    } else { setStep(p => p + 1) }
  }

  const handleAssessmentComplete = () => {
    const next = currentAssessment + 1
    if (next < assessmentQueue.length) setCurrentAssessment(next)
    else setAssessmentsDone(true)
  }

  const handleSkip = () => {
    const next = currentAssessment + 1
    if (next < assessmentQueue.length) setCurrentAssessment(next)
    else setAssessmentsDone(true)
  }

  const handleSubmit = () => {
    const fromAssessment = Object.keys(assessmentResults)
    const finalSkills = selectedSkills.length > 0 ? selectedSkills : fromAssessment
    const skillScore = knowSkills === false ? getSkillScore(assessmentResults) : null
    setUserProfile({ dreamCompany: finalCompany || 'Google', expectedSalary, targetCareer: finalCareer || targetCareer, skills: finalSkills, studyHours, interestLevel, assessmentResults, skillScore, knowSkills })
    addNotification({ type: 'success', message: '🎉 Profile created! Generating your analysis...' })
    navigate('/dashboard')
  }

  const canNext = [dreamCompany && (targetCareer !== 'Other' || customCareer.trim()), knowSkills !== null, true, assessmentsDone || step < 3][step]

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', paddingTop: 60 }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: '40px 20px' }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>
            Build Your Career Profile
          </h1>
          <p style={{ color: 'var(--text-sub)', fontSize: 14 }}>Answer 4 quick steps to get your ML-powered prediction</p>
        </motion.div>

        {/* Step indicator */}
        <div className="flex items-center justify-between mb-8">
          {STEPS.map((label, i) => {
            const done = step > i; const active = step === i
            return (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-1">
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700,
                    background: done ? 'var(--success)' : active ? 'var(--primary)' : 'var(--bg-alt)',
                    color: (done || active) ? '#fff' : 'var(--text-muted)',
                    border: active ? '2px solid var(--border-focus)' : '2px solid transparent',
                    transition: 'all 0.3s',
                  }}>{done ? '✓' : i + 1}</div>
                  <span style={{ fontSize: 11, color: active ? 'var(--primary)' : 'var(--text-muted)', fontWeight: active ? 600 : 400 }} className="hidden sm:block">{label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div style={{ flex: 1, height: 2, background: step > i ? 'var(--primary)' : 'var(--border)', margin: '0 6px', borderRadius: 4, transition: 'background 0.4s' }} />
                )}
              </React.Fragment>
            )
          })}
        </div>

        {/* Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25 }}
            className="card"
          >

            {/* ── STEP 0: Company & Career ─────────── */}
            {step === 0 && (
              <div style={{ padding: 32 }}>
                <SectionLabel>🏢 Dream Company</SectionLabel>
                <div className="flex flex-wrap gap-2 mb-6">
                  {TOP_COMPANIES.slice(0, 15).map(co => (
                    <button key={co} onClick={() => setDreamCompany(co)}
                      className={`chip ${dreamCompany === co ? 'chip-active' : ''}`}>{co}</button>
                  ))}
                  <button onClick={() => setDreamCompany('Other')}
                    className={`chip ${dreamCompany === 'Other' ? 'chip-active' : ''}`}>+ Other</button>
                </div>
                {dreamCompany === 'Other' && (
                  <input className="input mb-6" value={customCompany} onChange={e => setCustomCompany(e.target.value)} placeholder="Enter company name..." />
                )}

                <SectionLabel>🎯 Target Career</SectionLabel>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {CAREERS.map(c => (
                    <button key={c.id} onClick={() => setTargetCareer(c.name)}
                      className="flex items-center gap-2 text-left transition-all"
                      style={{
                        padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                        background: targetCareer === c.name ? 'var(--primary-light)' : 'var(--bg-alt)',
                        border: `1.5px solid ${targetCareer === c.name ? 'var(--primary)' : 'transparent'}`,
                        color: targetCareer === c.name ? 'var(--primary)' : 'var(--text-sub)',
                      }}>
                      <span>{c.icon}</span> {c.name}
                    </button>
                  ))}
                  {/* Other option */}
                  <button onClick={() => setTargetCareer('Other')}
                    className="flex items-center gap-2 text-left transition-all"
                    style={{
                      padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                      background: targetCareer === 'Other' ? 'var(--accent-light)' : 'var(--bg-alt)',
                      border: `1.5px solid ${targetCareer === 'Other' ? 'var(--accent)' : 'transparent'}`,
                      color: targetCareer === 'Other' ? 'var(--accent)' : 'var(--text-sub)',
                    }}>
                    <span>✏️</span> Other (Custom Career)
                  </button>
                </div>
                {targetCareer === 'Other' && (
                  <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="mb-3">
                    <input
                      className="input"
                      value={customCareer}
                      onChange={e => setCustomCareer(e.target.value)}
                      placeholder="Enter your target career (e.g. Product Manager, DevOps)..."
                      autoFocus
                    />
                  </motion.div>
                )}
                <div className="mb-4" />

                <SectionLabel>💰 Expected Salary: <strong style={{ color: 'var(--primary)' }}>{expectedSalary} LPA</strong></SectionLabel>
                <input type="range" min={3} max={50} step={1} value={expectedSalary} onChange={e => setExpectedSalary(+e.target.value)} />
                <div className="flex justify-between mt-1" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  <span>3 LPA</span><span>50 LPA</span>
                </div>
              </div>
            )}

            {/* ── STEP 1: Skills ───────────────────── */}
            {step === 1 && (
              <div style={{ padding: 32 }}>
                <SectionLabel>🧠 Do you know your skills?</SectionLabel>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[{ val: true, icon: '✅', label: 'I know my skills', sub: "I'll select them" }, { val: false, icon: '🎯', label: 'Take assessment', sub: 'Auto-detect via MCQ' }].map(opt => (
                    <button key={String(opt.val)} onClick={() => setKnowSkills(opt.val)}
                      style={{
                        padding: '18px', borderRadius: 12, textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s',
                        background: knowSkills === opt.val ? 'var(--primary-light)' : 'var(--bg-alt)',
                        border: `1.5px solid ${knowSkills === opt.val ? 'var(--primary)' : 'transparent'}`,
                      }}>
                      <div style={{ fontSize: 24, marginBottom: 6 }}>{opt.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: knowSkills === opt.val ? 'var(--primary)' : 'var(--text-heading)' }}>{opt.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{opt.sub}</div>
                    </button>
                  ))}
                </div>

                {knowSkills === true && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                    <SectionLabel>Select your skills</SectionLabel>
                    <div className="flex flex-wrap gap-2">
                      {ALL_SKILLS.map(skill => (
                        <button key={skill} onClick={() => toggleSkill(skill)}
                          className={`chip ${selectedSkills.includes(skill) ? 'chip-active' : ''}`}>
                          {selectedSkills.includes(skill) ? '✓ ' : ''}{skill}
                        </button>
                      ))}
                    </div>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>{selectedSkills.length} selected</p>
                  </motion.div>
                )}

                {knowSkills === false && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    style={{ padding: 16, borderRadius: 12, background: 'var(--primary-light)', border: '1px solid #C7D2FE', textAlign: 'center' }}>
                    <p style={{ fontSize: 13, color: 'var(--primary)', fontWeight: 600 }}>We'll run 2 quick skill assessments</p>
                    <p style={{ fontSize: 12, color: 'var(--text-sub)', marginTop: 4 }}>5 MCQ each · ~4 minutes total</p>
                  </motion.div>
                )}
              </div>
            )}

            {/* ── STEP 2: Study Profile ─────────────── */}
            {step === 2 && (
              <div style={{ padding: 32 }}>
                <SectionLabel>⏱️ Daily Study Hours: <strong style={{ color: 'var(--primary)' }}>{studyHours}h / day</strong></SectionLabel>
                <input type="range" min={1} max={12} step={0.5} value={studyHours} onChange={e => setStudyHours(+e.target.value)} className="mb-1" />
                <div className="flex justify-between mb-6" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  <span>1h</span><span>6h</span><span>12h</span>
                </div>
                <div className="mb-6 p-3 rounded-xl" style={{ background: studyHours >= 6 ? 'var(--success-bg)' : 'var(--warning-bg)', border: `1px solid ${studyHours >= 6 ? '#BBF7D0' : '#FDE68A'}`, fontSize: 13, color: studyHours >= 6 ? 'var(--success)' : 'var(--warning)' }}>
                  {studyHours >= 8 ? '🔥 Intensive mode – maximum growth!' : studyHours >= 5 ? '⚡ Dedicated – great pace!' : studyHours >= 3 ? '📚 Moderate – steady progress.' : '⏳ Low – consider increasing.'}
                </div>

                <SectionLabel>❤️ Interest Level: <strong style={{ color: 'var(--accent)' }}>{interestLevel} / 10</strong></SectionLabel>
                <input type="range" min={1} max={10} step={1} value={interestLevel} onChange={e => setInterestLevel(+e.target.value)} className="mb-1" />
                <div className="flex justify-between mb-6" style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  <span>Not interested</span><span>Passionate 🔥</span>
                </div>

                <div className="p-4 rounded-xl" style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600 }}>Live Preview</p>
                  <div className="flex gap-6">
                    <span style={{ fontSize: 13, color: 'var(--text-body)' }}>📚 {studyHours}h/day</span>
                    <span style={{ fontSize: 13, color: 'var(--text-body)' }}>❤️ {interestLevel}/10</span>
                    <span style={{ fontSize: 13, color: 'var(--success)', fontWeight: 600 }}>
                      ~{Math.round((0.2 * interestLevel / 10 + 0.3 * studyHours / 12) * 100)}% effort score
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 3: Assessment ────────────────── */}
            {step === 3 && !assessmentsDone && (
              <div>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
                  <div className="flex items-center gap-3">
                    <div className="icon-wrap" style={{ background: 'var(--primary-light)', color: 'var(--primary)', width: 38, height: 38, borderRadius: 10, fontSize: 18 }}>🧪</div>
                    <div>
                      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-heading)' }}>Skill Assessment {currentAssessment + 1}/{assessmentQueue.length}</h3>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Testing: {assessmentQueue[currentAssessment]}</p>
                    </div>
                  </div>
                </div>
                <SkillAssessment skill={assessmentQueue[currentAssessment]} onComplete={handleAssessmentComplete} onSkip={handleSkip} />
              </div>
            )}

            {step === 3 && assessmentsDone && (
              <div style={{ padding: 32, textAlign: 'center' }}>
                <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.5 }} style={{ fontSize: 52, marginBottom: 12 }}>🎉</motion.div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-heading)', marginBottom: 6 }}>Assessment Complete!</h3>
                <p style={{ fontSize: 13, color: 'var(--text-sub)', marginBottom: 20 }}>{Object.keys(assessmentResults).length} skills evaluated</p>
                <div className="space-y-3 mb-4">
                  {Object.entries(assessmentResults).map(([skill, res]) => {
                    const c = res.level === 'Advanced' ? 'var(--success)' : res.level === 'Intermediate' ? 'var(--primary)' : 'var(--warning)'
                    return (
                      <div key={skill} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-heading)' }}>{skill}</span>
                        <span className="badge" style={{ background: `${c}15`, color: c }}>{res.score}% · {res.level}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* ── Navigation ────────────────────────── */}
            {!(step === 3 && !assessmentsDone) && (
              <div className="flex gap-3" style={{ padding: '0 32px 32px' }}>
                {step > 0 && <button onClick={() => setStep(p => p - 1)} className="btn btn-secondary flex-1">← Back</button>}
                {step < 3
                  ? <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleNext}
                      disabled={!canNext} className="btn btn-primary flex-1"
                      style={{ opacity: canNext ? 1 : 0.5, cursor: canNext ? 'pointer' : 'not-allowed' }}>
                      Next →
                    </motion.button>
                  : <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={handleSubmit}
                      className="btn btn-primary flex-1">
                      🚀 Generate My Analysis
                    </motion.button>
                }
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function SectionLabel({ children }) {
  return <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-sub)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{children}</p>
}
