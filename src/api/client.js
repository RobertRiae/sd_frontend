import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const getResults = async (verdict = null, limit = 20, offset = 0) => {
  const params = { limit, offset };
  if (verdict) params.verdict = verdict;
  const res = await api.get('/results', { params });
  return res.data;
};

export const getResult = async (id) => {
  const res = await api.get(`/results/${id}`);
  return res.data;
};

export const getStats = async () => {
  const res = await api.get('/results/stats');
  return res.data;
};

export const analyzeScam = async (sender, subject, body) => {
  const res = await api.post('/analyze/scam', { sender, subject, body });
  return res.data;
};

export const getUserResults = async (userEmail, verdict = null, limit = 20, offset = 0) => {
  const params = { limit, offset };
  if (verdict) params.verdict = verdict;
  const res = await api.get(`/results/user/${userEmail}`, { params });
  return res.data;
};
export default api;
