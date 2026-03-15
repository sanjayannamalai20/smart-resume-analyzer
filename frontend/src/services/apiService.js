import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080/api',
  timeout: 60000,
});

// ── Interceptors ──────────────────────────────────────────
API.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ── Endpoints ─────────────────────────────────────────────

/**
 * Upload resume PDF + job description text.
 * @param {File} resumeFile  - PDF file object
 * @param {string} jobDesc   - raw job description text
 * @returns {Promise<AnalysisResult>}
 */
export async function analyzeResume(resumeFile, jobDesc) {
  const form = new FormData();
  form.append('resume', resumeFile);
  form.append('jobDescription', jobDesc);

  const { data } = await API.post('/analyze', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}

/**
 * Fetch past analysis records from MySQL.
 * @returns {Promise<AnalysisResult[]>}
 */
export async function fetchHistory() {
  const { data } = await API.get('/history');
  return data;
}

/**
 * Fetch a single analysis record by ID.
 * @param {number} id
 * @returns {Promise<AnalysisResult>}
 */
export async function fetchAnalysisById(id) {
  const { data } = await API.get(`/history/${id}`);
  return data;
}

/**
 * Delete a history record.
 * @param {number} id
 */
export async function deleteAnalysis(id) {
  await API.delete(`/history/${id}`);
}
