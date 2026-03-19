import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../context/AppContext'

const FALLBACK_QUESTIONS = {
  JavaScript: [
    { q: 'Which keyword declares a block-scoped variable?', opts: ['var', 'let', 'function', 'const'], ans: 1 },
    { q: 'What does `===` check?', opts: ['Value only', 'Type only', 'Value and type', 'Reference'], ans: 2 },
    { q: 'Which method adds an element to the end of an array?', opts: ['push()', 'pop()', 'shift()', 'splice()'], ans: 0 },
    { q: 'What is a Promise used for?', opts: ['Styling DOM', 'Async operations', 'Event handling', 'Module imports'], ans: 1 },
    { q: '`typeof null` returns?', opts: ['"null"', '"undefined"', '"object"', '"boolean"'], ans: 2 },
  ],
  Python: [
    { q: 'Which function prints text in Python?', opts: ['echo()', 'console.log()', 'print()', 'write()'], ans: 2 },
    { q: 'What is the correct way to define a function?', opts: ['function f():', 'def f():', 'fn f():', 'define f():'], ans: 1 },
    { q: 'Which is a Python list?', opts: ['(1,2,3)', '[1,2,3]', '{1,2,3}', '<1,2,3>'], ans: 1 },
    { q: 'How do you start a comment in Python?', opts: ['//', '#', '/*', '--'], ans: 1 },
    { q: 'What does `len([1,2,3])` return?', opts: ['2', '3', '4', 'Error'], ans: 1 },
  ],
  React: [
    { q: 'Which hook manages component state?', opts: ['useEffect', 'useState', 'useRef', 'useMemo'], ans: 1 },
    { q: 'What does JSX stand for?', opts: ['Java Syntax Extension', 'JavaScript XML', 'JSON Extended', 'JS Extension'], ans: 1 },
    { q: 'How do you pass data to a child component?', opts: ['State', 'Props', 'Ref', 'Context'], ans: 1 },
    { q: 'Which hook runs after every render?', opts: ['useState', 'useCallback', 'useEffect', 'useReducer'], ans: 2 },
    { q: 'React.Fragment is used to?', opts: ['Add styles', 'Wrap without extra DOM', 'Handle events', 'Fetch data'], ans: 1 },
  ],
  SQL: [
    { q: 'Which command retrieves data from a table?', opts: ['INSERT', 'DELETE', 'SELECT', 'UPDATE'], ans: 2 },
    { q: 'What does JOIN do in SQL?', opts: ['Deletes rows', 'Combines rows from tables', 'Creates index', 'Adds column'], ans: 1 },
    { q: 'What is a PRIMARY KEY?', opts: ['Nullable column', 'Unique row identifier', 'Foreign reference', 'Auto index'], ans: 1 },
    { q: 'Which aggregate function counts rows?', opts: ['SUM()', 'AVG()', 'MAX()', 'COUNT()'], ans: 3 },
    { q: 'What does WHERE clause do?', opts: ['Sorts results', 'Filters rows', 'Groups data', 'Joins tables'], ans: 1 },
  ],
  'Machine Learning': [
    { q: 'Which algorithm is used for classification?', opts: ['Linear Regression', 'Logistic Regression', 'K-Means', 'PCA'], ans: 1 },
    { q: 'What is overfitting?', opts: ['Model too simple', 'Model memorises training data', 'Low accuracy', 'Missing features'], ans: 1 },
    { q: 'Which metric is used for classification accuracy?', opts: ['RMSE', 'R²', 'F1-Score', 'MAE'], ans: 2 },
    { q: 'Training data is used for?', opts: ['Final testing', 'Learning model parameters', 'UI rendering', 'Data cleaning'], ans: 1 },
    { q: 'What is a hyperparameter?', opts: ['Model output', 'Training data label', 'Config set before training', 'Loss function'], ans: 2 },
  ],
  'Data Analysis': [
    { q: 'Which Python library is used for data manipulation?', opts: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'], ans: 1 },
    { q: 'What does a scatter plot show?', opts: ['Frequency distribution', 'Trend over time', 'Relationship between 2 vars', 'Proportion'], ans: 2 },
    { q: 'What is missing data called?', opts: ['Noise', 'Null values', 'Outliers', 'Bias'], ans: 1 },
    { q: 'Mean is?', opts: ['Most frequent value', 'Middle value', 'Sum / Count', 'Max - Min'], ans: 2 },
    { q: 'CSV stands for?', opts: ['Comma Separated Values', 'Code Structured Variables', 'Contained System View', 'Cell Sorted Values'], ans: 0 },
  ],
  Docker: [
    { q: 'What is a Docker container?', opts: ['Virtual machine', 'Lightweight isolated app env', 'Cloud instance', 'Git branch'], ans: 1 },
    { q: 'Which command starts a container?', opts: ['docker build', 'docker run', 'docker push', 'docker pull'], ans: 1 },
    { q: 'What is a Dockerfile?', opts: ['Container log', 'Image build instructions', 'Network config', 'Volume mapping'], ans: 1 },
    { q: 'Docker Hub is?', opts: ['A code editor', 'Registry for Docker images', 'CI/CD tool', 'Cloud database'], ans: 1 },
    { q: 'What does docker-compose do?', opts: ['Build single image', 'Manages multi-container apps', 'Deploy to cloud', 'Monitor logs'], ans: 1 },
  ],
  Figma: [
    { q: 'Figma is primarily used for?', opts: ['Backend coding', 'UI/UX design', 'Database management', 'Machine learning'], ans: 1 },
    { q: 'What is a component in Figma?', opts: ['A page', 'Reusable design element', 'Color palette', 'Export setting'], ans: 1 },
    { q: 'Auto Layout in Figma is used for?', opts: ['Animation', 'Responsive design frames', 'Image compression', 'Prototype linking'], ans: 1 },
    { q: 'What is a Frame in Figma?', opts: ['An image', 'A container for designs', 'A plugin', 'A color style'], ans: 1 },
    { q: 'Prototyping in Figma means?', opts: ['Writing code', 'Creating interactive flows', 'Exporting assets', 'Sharing design link'], ans: 1 },
  ],
}

const TIMER_SECS = 30

function getLevel(score) {
  if (score >= 80) return { label: 'Advanced', color: 'var(--success)' }
  if (score >= 50) return { label: 'Intermediate', color: 'var(--primary)' }
  return { label: 'Beginner', color: 'var(--warning)' }
}

export default function SkillAssessment({ skill, onComplete, onSkip }) {
  const { setAssessmentResults } = useApp()
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([])
  const [timer, setTimer] = useState(TIMER_SECS)
  const [finished, setFinished] = useState(false)
  const [result, setResult] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const qs = FALLBACK_QUESTIONS[skill] || FALLBACK_QUESTIONS.JavaScript
    setQuestions(qs)
    setCurrent(0); setSelected(null); setAnswers([]); setTimer(TIMER_SECS); setFinished(false); setResult(null)
  }, [skill])

  useEffect(() => {
    if (!questions.length || finished) return
    timerRef.current = setInterval(() => {
      setTimer(t => {
        if (t <= 1) { clearInterval(timerRef.current); handleNext(true); return TIMER_SECS }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timerRef.current)
  }, [current, questions, finished])

  const handleSelect = (idx) => { if (selected === null) setSelected(idx) }

  const handleNext = (timeout = false) => {
    clearInterval(timerRef.current)
    const sel = timeout ? -1 : (selected ?? -1)
    const correctIdx = questions[current]?.ans ?? -1
    const newAnswers = [...answers, { selected: sel, correct: correctIdx, isCorrect: sel === correctIdx }]
    setAnswers(newAnswers)

    if (current + 1 >= questions.length) {
      const correctCount = newAnswers.filter(a => a.isCorrect).length
      const score = Math.round((correctCount / questions.length) * 100)
      const lvl = getLevel(score)
      const res = { score, correct: correctCount, total: questions.length, level: lvl.label }
      setResult(res)
      setFinished(true)
      setAssessmentResults(prev => ({ ...prev, [skill]: res }))
    } else {
      setCurrent(c => c + 1)
      setSelected(null)
      setTimer(TIMER_SECS)
    }
  }

  if (!questions.length) return <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</div>

  if (finished && result) {
    const lvl = getLevel(result.score)
    return (
      <div style={{ padding: 32, textAlign: 'center' }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ width: 100, height: 100, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: `${lvl.color}15`, border: `3px solid ${lvl.color}`, margin: '0 auto 16px', fontSize: 36 }}>
          {result.level === 'Advanced' ? '🏆' : result.level === 'Intermediate' ? '⚡' : '📚'}
        </motion.div>
        <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-heading)', marginBottom: 4 }}>Assessment Complete</h3>
        <p style={{ fontSize: 14, color: 'var(--text-sub)', marginBottom: 20 }}>{skill} · {result.correct}/{result.total} correct</p>
        <div style={{ fontSize: 36, fontWeight: 900, color: lvl.color, fontFamily: 'Poppins', marginBottom: 8 }}>{result.score}%</div>
        <span className="badge" style={{ background: `${lvl.color}15`, color: lvl.color, fontSize: 13, padding: '6px 16px' }}>{result.level}</span>
        <div style={{ marginTop: 24 }}>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={() => onComplete(result)} className="btn btn-primary w-full" style={{ padding: '12px', justifyContent: 'center' }}>
            Continue →
          </motion.button>
        </div>
      </div>
    )
  }

  const q = questions[current]
  const timerPct = (timer / TIMER_SECS) * 100

  return (
    <div style={{ padding: 28 }}>
      {/* Progress + Timer */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div key={i} style={{ width: 28, height: 4, borderRadius: 100, background: i < current ? 'var(--primary)' : i === current ? 'var(--primary)' : 'var(--bg-alt)' }} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <div style={{ width: 36, height: 36, borderRadius: '50%', border: `3px solid ${timer <= 10 ? 'var(--danger)' : 'var(--primary)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: timer <= 10 ? 'var(--danger)' : 'var(--primary)' }}>
            {timer}
          </div>
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2 }}>
          <p style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Q{current + 1} of {questions.length}</p>
          <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-heading)', marginBottom: 20, lineHeight: 1.5 }}>{q.q}</h3>

          <div className="space-y-3">
            {q.opts.map((opt, i) => {
              const isSelected = selected === i
              const isCorrect = selected !== null && i === q.ans
              const isWrong = selected === i && i !== q.ans
              return (
                <motion.button
                  key={i}
                  whileHover={selected === null ? { scale: 1.01 } : {}}
                  whileTap={selected === null ? { scale: 0.99 } : {}}
                  onClick={() => handleSelect(i)}
                  style={{
                    width: '100%', textAlign: 'left', padding: '13px 16px', borderRadius: 12, cursor: selected === null ? 'pointer' : 'default',
                    border: `1.5px solid ${isCorrect && selected !== null ? 'var(--success)' : isWrong ? 'var(--danger)' : isSelected ? 'var(--primary)' : 'var(--border)'}`,
                    background: isCorrect && selected !== null ? 'var(--success-bg)' : isWrong ? 'var(--danger-bg)' : isSelected ? 'var(--primary-light)' : 'var(--bg)',
                    transition: 'all 0.2s', fontSize: 14, fontWeight: 500,
                    color: isCorrect && selected !== null ? 'var(--success)' : isWrong ? 'var(--danger)' : isSelected ? 'var(--primary)' : 'var(--text-body)',
                  }}>
                  <span style={{ marginRight: 10, fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="flex gap-3 mt-5">
        <button onClick={onSkip} className="btn btn-ghost" style={{ fontSize: 13 }}>Skip assessment</button>
        <motion.button
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
          onClick={() => handleNext(false)}
          disabled={selected === null}
          className="btn btn-primary flex-1"
          style={{ opacity: selected === null ? 0.5 : 1, cursor: selected === null ? 'not-allowed' : 'pointer' }}>
          {current + 1 === questions.length ? 'Finish' : 'Next →'}
        </motion.button>
      </div>
    </div>
  )
}
