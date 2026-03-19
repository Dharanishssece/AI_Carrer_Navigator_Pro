import axios from 'axios'

const API = axios.create({ baseURL: '/api' })

// Career APIs
export const predictCareer = (data) => API.post('/career/predict', data)
export const getSkillsDemand = () => API.get('/career/skills-demand')
export const compareCareer = (data) => API.post('/career/comparison', data)
export const getAllCareers = () => API.get('/career/all-careers')
export const generateRoadmap = (data) => API.post('/career/roadmap', data)

// Assessment APIs
export const getAssessmentQuestions = (skill) => API.get(`/assessment/questions/${skill}`)
export const getAvailableSkills = () => API.get('/assessment/skills')
export const submitAssessment = (data) => API.post('/assessment/score', data)

// ML APIs
export const mlPredict = (data) => API.post('/ml/predict', data)
export const mlHealth = () => API.get('/ml/health')
