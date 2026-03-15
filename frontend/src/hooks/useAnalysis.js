import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysisContext } from '../context/AnalysisContext';
import { analyzeResume } from '../services/apiService';

export function useAnalysis() {
  const { setAnalysisResult, setIsLoading, setError, isLoading, error } =
    useAnalysisContext();
  const navigate = useNavigate();

  const runAnalysis = useCallback(
    async (resumeFile, jobDesc) => {
      if (!resumeFile || !jobDesc.trim()) return;

      setIsLoading(true);
      setError(null);

      try {
        const result = await analyzeResume(resumeFile, jobDesc);
        setAnalysisResult(result);
        navigate('/results');
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [setAnalysisResult, setIsLoading, setError, navigate]
  );

  return { runAnalysis, isLoading, error };
}
