import { analyzeResumeText } from '../utils/resumeAnalyzer'

const delay = (ms = 700) => new Promise((r) => setTimeout(r, ms))

/**
 * Mock async API — swap for a real backend / ML service later.
 * Scores are deterministic from the extracted text: same resume → same scores;
 * different content → different scores (no random jitter per run).
 * @param {string} resumeText
 */
export async function analyzeResume(resumeText) {
  await delay(820)
  return analyzeResumeText(resumeText || '')
}
