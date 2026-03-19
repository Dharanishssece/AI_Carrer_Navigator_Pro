const fs = require('fs');
const path = require('path');

const datasetPath = path.join(__dirname, '../data/jobDataset.json');

let dataset = null;

function loadDataset() {
  if (!dataset) {
    const raw = fs.readFileSync(datasetPath, 'utf8');
    dataset = JSON.parse(raw);
  }
  return dataset;
}

function getAllSkills() {
  const data = loadDataset();
  return data.skills;
}

function getSkillDemand() {
  const data = loadDataset();
  return data.skills.map(skill => ({
    name: skill.name,
    demandPercentage: skill.demandPercentage,
    avgSalary: skill.avgSalary,
    jobCount: skill.jobCount,
    topCompanies: skill.topCompanies,
    relatedCareers: skill.relatedCareers,
    category: skill.category
  })).sort((a, b) => b.demandPercentage - a.demandPercentage);
}

function getSkillsByCategory(category) {
  const data = loadDataset();
  return data.skills.filter(s => s.category === category);
}

function getSkillByName(name) {
  const data = loadDataset();
  return data.skills.find(s => s.name.toLowerCase() === name.toLowerCase());
}

function calculateSuccessImpact(skillName) {
  const skill = getSkillByName(skillName);
  if (!skill) return 0;
  // Impact = demand * 0.5 + salary factor * 0.5
  const demandFactor = skill.demandPercentage / 100;
  const salaryFactor = Math.min(skill.avgSalary / 2000000, 1);
  return Math.round((demandFactor * 0.6 + salaryFactor * 0.4) * 100);
}

function getDataSources() {
  const data = loadDataset();
  return {
    sources: data.dataSources,
    totalJobs: data.totalJobsAnalyzed,
    lastUpdated: data.lastUpdated
  };
}

module.exports = {
  getAllSkills,
  getSkillDemand,
  getSkillsByCategory,
  getSkillByName,
  calculateSuccessImpact,
  getDataSources
};
