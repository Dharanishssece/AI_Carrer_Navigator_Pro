/**
 * Rule-Based Scoring Engine
 * Calculates career success probability using weighted formula
 */

const CAREER_REQUIREMENTS = {
  'Software Developer': {
    requiredSkills: ['JavaScript', 'Python', 'Java', 'Git', 'Node.js', 'React', 'TypeScript', 'SQL'],
    minSkills: 4,
    avgSalary: { min: 600000, max: 2500000 },
    difficulty: 'Medium',
    timeToReady: 16
  },
  'Data Scientist': {
    requiredSkills: ['Python', 'Machine Learning', 'SQL', 'Deep Learning', 'TensorFlow', 'Data Analysis', 'Git'],
    minSkills: 4,
    avgSalary: { min: 900000, max: 3500000 },
    difficulty: 'High',
    timeToReady: 24
  },
  'UI/UX Designer': {
    requiredSkills: ['Figma', 'JavaScript', 'React', 'Digital Marketing'],
    minSkills: 2,
    avgSalary: { min: 500000, max: 1800000 },
    difficulty: 'Medium',
    timeToReady: 12
  },
  'Data Analyst': {
    requiredSkills: ['SQL', 'Python', 'Data Analysis', 'Power BI', 'Excel'],
    minSkills: 3,
    avgSalary: { min: 500000, max: 1500000 },
    difficulty: 'Medium',
    timeToReady: 14
  },
  'DevOps Engineer': {
    requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Git', 'Python', 'Linux'],
    minSkills: 3,
    avgSalary: { min: 800000, max: 2800000 },
    difficulty: 'High',
    timeToReady: 20
  },
  'Cybersecurity Analyst': {
    requiredSkills: ['Cybersecurity', 'Networking', 'Python', 'Linux', 'Git'],
    minSkills: 3,
    avgSalary: { min: 700000, max: 2200000 },
    difficulty: 'High',
    timeToReady: 18
  },
  'Mobile Developer': {
    requiredSkills: ['Flutter', 'JavaScript', 'React', 'Java', 'Git'],
    minSkills: 3,
    avgSalary: { min: 600000, max: 2000000 },
    difficulty: 'Medium',
    timeToReady: 16
  },
  'Digital Marketer': {
    requiredSkills: ['Digital Marketing', 'Data Analysis', 'JavaScript'],
    minSkills: 2,
    avgSalary: { min: 300000, max: 1200000 },
    difficulty: 'Low',
    timeToReady: 8
  }
};

function calculateRuleBasedScore(params) {
  const { skillScore, studyHours, interestLevel, skills, targetCareer } = params;

  // Normalize inputs (0-1)
  const skillMatch = Math.min(skillScore / 100, 1);
  const effort = Math.min(studyHours / 12, 1);
  const interest = Math.min(interestLevel / 10, 1);

  // Rule-Based Formula: Success% = (0.5 × Skill Match) + (0.2 × Interest) + (0.3 × Effort)
  const ruleBasedScore = (0.5 * skillMatch) + (0.2 * interest) + (0.3 * effort);

  return Math.round(ruleBasedScore * 100);
}

function analyzeSkillGap(userSkills, targetCareer) {
  const careerReq = CAREER_REQUIREMENTS[targetCareer];
  if (!careerReq) return { missingSkills: [], matchedSkills: [], gapLevel: 'Unknown', gapCount: 0 };

  const required = careerReq.requiredSkills;
  const userSkillsLower = userSkills.map(s => s.toLowerCase());

  const matchedSkills = required.filter(s => userSkillsLower.includes(s.toLowerCase()));
  const missingSkills = required.filter(s => !userSkillsLower.includes(s.toLowerCase()));

  const matchRatio = matchedSkills.length / required.length;
  let gapLevel = 'Critical';
  if (matchRatio >= 0.8) gapLevel = 'Minimal';
  else if (matchRatio >= 0.5) gapLevel = 'Moderate';
  else if (matchRatio >= 0.3) gapLevel = 'Significant';

  const skillsNeeded = Math.max(0, careerReq.minSkills - matchedSkills.length);

  return {
    missingSkills,
    matchedSkills,
    gapLevel,
    gapCount: missingSkills.length,
    skillsNeeded,
    matchRatio: Math.round(matchRatio * 100),
    requiredSkills: required,
    requirement: careerReq
  };
}

function calculateRiskLevel(successPercent) {
  if (successPercent >= 75) return { level: 'Low', color: 'green', message: '✅ You are on the right track!' };
  if (successPercent >= 50) return { level: 'Medium', color: 'yellow', message: '⚡ With more effort, you can succeed.' };
  return {
    level: 'High',
    color: 'red',
    message: '⚠️ High risk of failure in this career path. Consider alternatives or increase efforts significantly.'
  };
}

function getAlternativeCareers(targetCareer, userSkills) {
  const alternatives = [];
  const userSkillsLower = userSkills.map(s => s.toLowerCase());

  for (const [career, req] of Object.entries(CAREER_REQUIREMENTS)) {
    if (career === targetCareer) continue;
    const matched = req.requiredSkills.filter(s => userSkillsLower.includes(s.toLowerCase()));
    const matchRatio = matched.length / req.requiredSkills.length;
    alternatives.push({
      career,
      matchRatio: Math.round(matchRatio * 100),
      matchedSkills: matched.length,
      requiredSkills: req.requiredSkills.length,
      difficulty: req.difficulty,
      avgSalary: req.avgSalary,
      timeToReady: req.timeToReady
    });
  }

  return alternatives.sort((a, b) => b.matchRatio - a.matchRatio).slice(0, 3);
}

function getCareerComparison(careers, userSkills, studyHours, interestLevel) {
  return careers.map(career => {
    const req = CAREER_REQUIREMENTS[career] || {};
    const userSkillsLower = userSkills.map(s => s.toLowerCase());
    const required = req.requiredSkills || [];
    const matched = required.filter(s => userSkillsLower.includes(s.toLowerCase()));
    const skillScore = required.length > 0 ? (matched.length / required.length) * 100 : 50;
    const ruleScore = calculateRuleBasedScore({ skillScore, studyHours, interestLevel, skills: userSkills, targetCareer: career });
    const risk = calculateRiskLevel(ruleScore);

    return {
      career,
      successRate: ruleScore,
      riskLevel: risk.level,
      difficulty: req.difficulty || 'Medium',
      timeToReady: req.timeToReady || 12,
      skillMatch: Math.round((matched.length / Math.max(required.length, 1)) * 100),
      avgSalaryMin: req.avgSalary?.min || 500000,
      avgSalaryMax: req.avgSalary?.max || 1500000
    };
  });
}

module.exports = {
  calculateRuleBasedScore,
  analyzeSkillGap,
  calculateRiskLevel,
  getAlternativeCareers,
  getCareerComparison,
  CAREER_REQUIREMENTS
};
