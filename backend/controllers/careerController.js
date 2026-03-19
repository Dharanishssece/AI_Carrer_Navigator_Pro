const { getSkillDemand, getDataSources, calculateSuccessImpact, getAllSkills } = require('../utils/datasetProcessor');
const {
  calculateRuleBasedScore, analyzeSkillGap, calculateRiskLevel,
  getAlternativeCareers, getCareerComparison, CAREER_REQUIREMENTS
} = require('../utils/scoring');

// GET /api/career/skills-demand
const getSkillsDemand = (req, res) => {
  try {
    const skills = getSkillDemand();
    const sources = getDataSources();
    res.json({ success: true, data: skills, metadata: sources });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/career/predict
const predictCareer = (req, res) => {
  try {
    const { skills = [], studyHours = 4, interestLevel = 5, targetCareer = 'Software Developer', assessmentScore = 50 } = req.body;

    const gapAnalysis = analyzeSkillGap(skills, targetCareer);
    const skillScore = assessmentScore || gapAnalysis.matchRatio;
    const ruleScore = calculateRuleBasedScore({ skillScore, studyHours, interestLevel, skills, targetCareer });
    const risk = calculateRiskLevel(ruleScore);
    const alternatives = getAlternativeCareers(targetCareer, skills);

    res.json({
      success: true,
      data: {
        targetCareer,
        ruleBasedScore: ruleScore,
        skillGap: gapAnalysis,
        risk,
        alternatives
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/career/comparison
const compareCareer = (req, res) => {
  try {
    const { careers = ['Software Developer', 'Data Scientist', 'UI/UX Designer'], skills = [], studyHours = 4, interestLevel = 5 } = req.body;
    const comparison = getCareerComparison(careers, skills, studyHours, interestLevel);
    res.json({ success: true, data: comparison });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/career/all-careers
const getAllCareers = (req, res) => {
  try {
    const careers = Object.entries(CAREER_REQUIREMENTS).map(([name, req]) => ({
      name,
      requiredSkills: req.requiredSkills,
      difficulty: req.difficulty,
      timeToReady: req.timeToReady,
      avgSalary: req.avgSalary
    }));
    res.json({ success: true, data: careers });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/career/roadmap
const generateRoadmap = (req, res) => {
  try {
    const { targetCareer = 'Software Developer', dreamCompany = 'Google', missingSkills = [], studyHours = 4 } = req.body;

    const weeks = [];
    const allSkillsToLearn = missingSkills.slice(0, 8);
    const skillsPerWeek = Math.ceil(allSkillsToLearn.length / 6) || 1;

    const weekTitles = [
      'Foundation & Basics',
      'Core Skills Development',
      'Advanced Concepts',
      'Projects & Practice',
      'Interview Preparation',
      'Mock Interviews & Final Prep'
    ];

    for (let week = 1; week <= 6; week++) {
      const weekSkills = allSkillsToLearn.slice((week - 1) * skillsPerWeek, week * skillsPerWeek);
      const days = [];
      for (let day = 1; day <= 7; day++) {
        const tasks = [];
        if (weekSkills.length > 0) {
          tasks.push(`Study ${weekSkills[0]} - Day ${day} module`);
          if (studyHours >= 4) tasks.push('Practice coding exercises (1 hr)');
          if (studyHours >= 6) tasks.push('Build a mini-project component');
          if (day === 7) tasks.push('Weekly revision and self-assessment');
        } else {
          tasks.push(`Review ${targetCareer} interview patterns`);
          tasks.push('Solve 2 LeetCode/HackerRank problems');
          if (day === 7) tasks.push('Mock interview with timer');
        }
        days.push({ day, tasks });
      }
      weeks.push({
        week,
        title: `Week ${week}: ${weekTitles[week - 1]}`,
        skills: weekSkills,
        days
      });
    }

    // Add company-specific tips
    const companyTips = getCompanyTips(dreamCompany, targetCareer);

    res.json({
      success: true,
      data: {
        targetCareer,
        dreamCompany,
        totalWeeks: 6,
        weeks,
        companyTips
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

function getCompanyTips(company, career) {
  const tips = {
    Google: [`Focus on algorithms & data structures (LeetCode Hard)`, `System design is crucial`, `Google's L3-L5 levels require strong problem-solving`],
    Microsoft: [`Azure and cloud skills are a plus`, `Focus on behavioral interviews (STAR method)`, `Collaborative problem solving valued highly`],
    Amazon: [`Master the 14 Leadership Principles`, `Focus on scalability in system design`, `STAR method for all behavioral questions`],
    Meta: [`Product sense + execution skills`, `Focus on distributed systems`, `Strong emphasis on growth and impact metrics`]
  };
  return tips[company] || [`Research ${company}'s tech stack specifically`, `Check ${company} Glassdoor for interview patterns`, `Connect with ${company} employees on LinkedIn`];
}

module.exports = { getSkillsDemand, predictCareer, compareCareer, getAllCareers, generateRoadmap };
