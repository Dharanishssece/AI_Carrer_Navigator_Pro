export function getRiskLevel(successPercent) {
  if (successPercent >= 75) {
    return {
      level: 'Low',
      color: '#00ff88',
      bgColor: 'rgba(0, 255, 136, 0.1)',
      borderColor: 'rgba(0, 255, 136, 0.3)',
      icon: '✅',
      message: 'You are well-positioned for this career!',
      action: 'Keep up the consistent effort and deepen your skills.'
    }
  }
  if (successPercent >= 50) {
    return {
      level: 'Medium',
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.1)',
      borderColor: 'rgba(245, 158, 11, 0.3)',
      icon: '⚡',
      message: 'You have potential but need more preparation.',
      action: 'Increase your daily study hours and fill skill gaps urgently.'
    }
  }
  return {
    level: 'High',
    color: '#ff006e',
    bgColor: 'rgba(255, 0, 110, 0.1)',
    borderColor: 'rgba(255, 0, 110, 0.3)',
    icon: '⚠️',
    message: 'High risk of failure in this career path.',
    action: 'Strongly consider alternative careers or dramatically increase effort.'
  }
}

export function getAlternativesFromSkills(userSkills) {
  const careerSkillMap = {
    'Digital Marketer': ['Digital Marketing', 'Data Analysis'],
    'Data Analyst': ['SQL', 'Python', 'Data Analysis', 'Power BI'],
    'UI/UX Designer': ['Figma', 'JavaScript', 'React'],
    'Frontend Developer': ['JavaScript', 'React', 'TypeScript'],
    'Backend Developer': ['Node.js', 'Python', 'Java', 'SQL'],
    'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'Git'],
    'Data Scientist': ['Python', 'Machine Learning', 'Deep Learning', 'SQL'],
  }

  const userSkillsLower = userSkills.map(s => s.toLowerCase())
  return Object.entries(careerSkillMap)
    .map(([career, skills]) => {
      const matched = skills.filter(s => userSkillsLower.includes(s.toLowerCase()))
      return { career, match: Math.round((matched.length / skills.length) * 100), matched }
    })
    .sort((a, b) => b.match - a.match)
    .slice(0, 4)
}

export function getWarningMessage(successPercent, riskLevel) {
  if (riskLevel === 'High') {
    return `⚠️ WARNING: Your current success probability is only ${successPercent}%. This career choice carries HIGH RISK. Focus on bridging skill gaps before committing fully.`
  }
  if (riskLevel === 'Medium') {
    return `⚡ CAUTION: You need to significantly improve your skills and study consistency to succeed in this career.`
  }
  return `✅ ON TRACK: Your current trajectory shows strong potential.`
}
