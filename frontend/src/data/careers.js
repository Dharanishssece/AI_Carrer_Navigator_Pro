export const CAREERS = [
  {
    id: 'software-dev',
    name: 'Software Developer',
    icon: '💻',
    requiredSkills: ['JavaScript', 'Python', 'Java', 'Git', 'Node.js', 'React', 'TypeScript', 'SQL'],
    avgSalary: { min: 6, max: 25 },
    topCompanies: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix'],
    difficulty: 'Medium',
    timeToReady: 16,
    color: '#00d4ff',
    description: 'Build web and software applications across the full stack'
  },
  {
    id: 'data-scientist',
    name: 'Data Scientist',
    icon: '🔬',
    requiredSkills: ['Python', 'Machine Learning', 'SQL', 'Deep Learning', 'TensorFlow', 'Data Analysis'],
    avgSalary: { min: 9, max: 35 },
    topCompanies: ['Google', 'Amazon', 'Netflix', 'Uber', 'OpenAI'],
    difficulty: 'High',
    timeToReady: 24,
    color: '#a855f7',
    description: 'Extract insights from data using ML and statistical methods'
  },
  {
    id: 'uiux-designer',
    name: 'UI/UX Designer',
    icon: '🎨',
    requiredSkills: ['Figma', 'JavaScript', 'React', 'Digital Marketing'],
    avgSalary: { min: 5, max: 18 },
    topCompanies: ['Spotify', 'Airbnb', 'Canva', 'Notion', 'Zomato'],
    difficulty: 'Medium',
    timeToReady: 12,
    color: '#ff006e',
    description: 'Design intuitive user interfaces and experiences'
  },
  {
    id: 'data-analyst',
    name: 'Data Analyst',
    icon: '📊',
    requiredSkills: ['SQL', 'Python', 'Data Analysis', 'Power BI', 'Excel'],
    avgSalary: { min: 5, max: 15 },
    topCompanies: ['McKinsey', 'Deloitte', 'Flipkart', 'Paytm', 'Swiggy'],
    difficulty: 'Medium',
    timeToReady: 14,
    color: '#f59e0b',
    description: 'Analyze data trends and create business reports'
  },
  {
    id: 'devops',
    name: 'DevOps Engineer',
    icon: '⚙️',
    requiredSkills: ['Docker', 'Kubernetes', 'AWS', 'Git', 'Python'],
    avgSalary: { min: 8, max: 28 },
    topCompanies: ['AWS', 'Google Cloud', 'Microsoft Azure', 'Red Hat'],
    difficulty: 'High',
    timeToReady: 20,
    color: '#00ff88',
    description: 'Automate deployments and manage cloud infrastructure'
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Analyst',
    icon: '🛡️',
    requiredSkills: ['Cybersecurity', 'Networking', 'Python', 'Linux'],
    avgSalary: { min: 7, max: 22 },
    topCompanies: ['Palo Alto', 'CrowdStrike', 'IBM Security', 'Cisco'],
    difficulty: 'High',
    timeToReady: 18,
    color: '#ff4757',
    description: 'Protect systems and networks from cyber threats'
  },
  {
    id: 'mobile-dev',
    name: 'Mobile Developer',
    icon: '📱',
    requiredSkills: ['Flutter', 'JavaScript', 'React', 'Java', 'Git'],
    avgSalary: { min: 6, max: 20 },
    topCompanies: ['Google', 'Flipkart', 'Zomato', 'PhonePe', 'CRED'],
    difficulty: 'Medium',
    timeToReady: 16,
    color: '#2979ff',
    description: 'Build native and cross-platform mobile apps'
  },
  {
    id: 'digital-marketer',
    name: 'Digital Marketer',
    icon: '📢',
    requiredSkills: ['Digital Marketing', 'Data Analysis', 'JavaScript'],
    avgSalary: { min: 3, max: 12 },
    topCompanies: ['HubSpot', 'Ogilvy', 'Dentsu', 'WPP', 'Google'],
    difficulty: 'Low',
    timeToReady: 8,
    color: '#ff9f43',
    description: 'Drive growth through digital channels and campaigns'
  }
]

export const ALL_SKILLS = [
  'JavaScript', 'Python', 'Java', 'TypeScript', 'C++',
  'React', 'Node.js', 'Flutter', 'Angular', 'Vue.js',
  'SQL', 'MongoDB', 'PostgreSQL', 'Firebase',
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'Data Analysis', 'Power BI',
  'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP',
  'Git', 'Linux', 'Networking',
  'Figma', 'Digital Marketing', 'Cybersecurity'
]

export const TOP_COMPANIES = [
  'Google', 'Microsoft', 'Amazon', 'Meta', 'Apple',
  'Netflix', 'Uber', 'Airbnb', 'Spotify', 'Twitter',
  'Flipkart', 'Zomato', 'Swiggy', 'Paytm', 'CRED',
  'Infosys', 'TCS', 'Wipro', 'HCL', 'Accenture',
  'PhonePe', 'Meesho', 'OYO', 'BYJU\'S', 'Razorpay',
  'Goldman Sachs', 'JPMorgan', 'Deloitte', 'McKinsey', 'BCG',
  'OpenAI', 'DeepMind', 'NVIDIA', 'Salesforce', 'Oracle'
]

export function getCareerByName(name) {
  return CAREERS.find(c => c.name === name) || CAREERS[0]
}
