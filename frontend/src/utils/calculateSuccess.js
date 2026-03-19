/**
 * Client-side career success calculation
 * Mirrors backend scoring.js for instant feedback
 */

export function calculateSuccess({ skillScore = 50, studyHours = 4, interestLevel = 5 }) {
  const skillMatch = Math.min(skillScore / 100, 1)
  const effort = Math.min(studyHours / 12, 1)
  const interest = Math.min(interestLevel / 10, 1)

  // Rule-Based Formula: Success% = (0.5 × Skill Match) + (0.2 × Interest) + (0.3 × Effort)
  const score = (0.5 * skillMatch) + (0.2 * interest) + (0.3 * effort)
  return Math.round(score * 100)
}

export function getSuccessColor(percent) {
  if (percent >= 75) return '#00ff88'
  if (percent >= 50) return '#00d4ff'
  if (percent >= 30) return '#f59e0b'
  return '#ff006e'
}

export function getSuccessLabel(percent) {
  if (percent >= 75) return 'Excellent'
  if (percent >= 50) return 'Good'
  if (percent >= 30) return 'At Risk'
  return 'Critical'
}

export function calculateImprovedScore({ skillScore, studyHours, interestLevel, extraHours = 2, extraSkills = 2 }) {
  const improvedStudy = Math.min(studyHours + extraHours, 12)
  const improvedSkill = Math.min(skillScore + (extraSkills * 10), 100)
  return calculateSuccess({ skillScore: improvedSkill, studyHours: improvedStudy, interestLevel })
}

export function generateEffortData(skillScore, interestLevel) {
  const data = []
  for (let hours = 1; hours <= 12; hours++) {
    data.push({
      hours,
      success: calculateSuccess({ skillScore, studyHours: hours, interestLevel }),
      label: `${hours}h/day`
    })
  }
  return data
}
