const CAREER_SKILLS = {
  'Software Developer': ['JavaScript', 'Python', 'Java', 'Git', 'Node.js', 'React', 'TypeScript', 'SQL'],
  'Data Scientist': ['Python', 'Machine Learning', 'SQL', 'Deep Learning', 'TensorFlow', 'Data Analysis', 'Git'],
  'UI/UX Designer': ['Figma', 'JavaScript', 'React', 'Digital Marketing'],
  'Data Analyst': ['SQL', 'Python', 'Data Analysis', 'Power BI'],
  'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Git', 'Python'],
  'Cybersecurity Analyst': ['Cybersecurity', 'Python', 'Networking', 'Linux'],
  'Mobile Developer': ['Flutter', 'JavaScript', 'React', 'Java', 'Git'],
  'Digital Marketer': ['Digital Marketing', 'Data Analysis', 'JavaScript']
}

export function analyzeSkillGap(userSkills, targetCareer) {
  const required = CAREER_SKILLS[targetCareer] || CAREER_SKILLS['Software Developer']
  const userSkillsLower = userSkills.map(s => s.toLowerCase())

  const matched = required.filter(s => userSkillsLower.includes(s.toLowerCase()))
  const missing = required.filter(s => !userSkillsLower.includes(s.toLowerCase()))
  const matchRatio = Math.round((matched.length / required.length) * 100)

  let gapLevel = 'Critical'
  if (matchRatio >= 80) gapLevel = 'Minimal'
  else if (matchRatio >= 50) gapLevel = 'Moderate'
  else if (matchRatio >= 30) gapLevel = 'Significant'

  return {
    required,
    matched,
    missing,
    matchRatio,
    gapLevel,
    needCount: missing.length,
    message: missing.length === 0
      ? '🎉 You have all required skills!'
      : `You need ${missing.length} more skill${missing.length > 1 ? 's' : ''} for ${targetCareer}`
  }
}

export function getSkillScore(assessmentResults) {
  const results = Object.values(assessmentResults)
  if (results.length === 0) return 50
  const avg = results.reduce((sum, r) => sum + (r.score || 0), 0) / results.length
  return Math.round(avg)
}

export function getSkillsMatchedCount(userSkills, targetCareer) {
  const required = CAREER_SKILLS[targetCareer] || []
  const userSkillsLower = userSkills.map(s => s.toLowerCase())
  return required.filter(s => userSkillsLower.includes(s.toLowerCase())).length
}

export function ALL_CAREERS() {
  return Object.keys(CAREER_SKILLS)
}
