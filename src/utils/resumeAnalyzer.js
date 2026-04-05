/**
 * Frontend-only heuristics to approximate ATS fit and AI-like writing patterns.
 * Deterministic from content: better-structured, metric-rich resumes score higher on ATS;
 * generic / buzzword-heavy text scores higher on AI-style risk.
 */

const SECTION_PATTERNS = [
  { name: 'Experience', re: /\b(experience|employment|work history|professional experience)\b/i },
  { name: 'Education', re: /\b(education|academic|university|degree|b\.?s\.?c|m\.?s\.?|bachelor|master|ph\.?d)\b/i },
  { name: 'Skills', re: /\b(skills|technical skills|core competencies|technologies|proficien)\b/i },
  { name: 'Summary', re: /\b(summary|profile|objective|about me)\b/i },
  { name: 'Projects', re: /\b(projects?|portfolio)\b/i },
]

const ATS_KEYWORDS = [
  'leadership',
  'management',
  'developed',
  'implemented',
  'designed',
  'collaboration',
  'agile',
  'stakeholder',
  'metrics',
  'kpi',
  'delivered',
  'architected',
  'scaled',
]

const ACTION_VERBS = [
  'built',
  'led',
  'owned',
  'shipped',
  'launched',
  'optimized',
  'automated',
  'mentored',
  'negotiated',
]

const AI_BUZZWORDS = [
  'leverage',
  'synergy',
  'robust',
  'tapestry',
  'landscape',
  'delve',
  'realm',
  'passionate about',
  'keen eye',
  'foster',
  'spearhead',
  'orchestrat',
  'paradigm',
  'unlock',
  'holistic',
]

const GENERIC_OPENERS = [
  /^responsible for\b/i,
  /^worked on\b/i,
  /^helped (to )?\b/i,
]

/**
 * @param {string} text
 */
function normalize(text) {
  return text.replace(/\r\n/g, '\n').trim()
}

/**
 * @param {string} text
 */
function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length
}

/**
 * @param {string} text
 */
function sentenceLengthVariance(text) {
  const sentences = text.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 5)
  if (sentences.length < 2) return 0
  const lengths = sentences.map((s) => s.split(/\s+/).length)
  const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length
  const variance = lengths.reduce((sum, l) => sum + (l - mean) ** 2, 0) / lengths.length
  return Math.sqrt(variance)
}

/**
 * ATS score 0–100: composite of length, structure, contact, metrics, bullets, keywords.
 * Weak resumes cluster low; strong ones cluster high — varies clearly by quality.
 */
export function computeAtsScore(text) {
  const t = normalize(text)
  if (!t) return 0
  const wc = wordCount(t)
  const lower = t.toLowerCase()

  // 1. Length & substance (0–24) — thin resumes score much lower
  let lengthScore = 0
  if (wc < 35) lengthScore = 3
  else if (wc < 70) lengthScore = 8
  else if (wc < 110) lengthScore = 14
  else if (wc < 180) lengthScore = 18
  else if (wc < 280) lengthScore = 21
  else lengthScore = 24

  // 2. Section structure (0–26)
  const sectionCount = SECTION_PATTERNS.filter((s) => s.re.test(t)).length
  const structureScore = Math.min(26, sectionCount * 5.2)

  // 3. Contact block (0–14)
  let contactScore = 0
  if (/\b[\w.%+-]+@[\w.-]+\.[a-z]{2,}\b/i.test(t)) contactScore += 6
  if (/(\+?\d[\d\s().-]{8,}\d)/.test(t)) contactScore += 4
  if (/linkedin\.com/i.test(t)) contactScore += 4

  // 4. Quantified impact — density matters for differentiation (0–20)
  const metricRegex =
    /\d+\s*%|\$\s*[\d,]+|(?:\d{1,3}(?:,\d{3})+|\d+)\s*(?:\+|users|customers|%)|increased|decreased|reduced|saved|grew|million|billion|\b\d+x\b|by \d{1,3}%/gi
  const metricMatches = t.match(metricRegex) || []
  const per100 = wc > 0 ? (metricMatches.length / wc) * 100 : 0
  const metricsScore = Math.min(20, Math.round(metricMatches.length * 2.2 + per100 * 1.5))

  // 5. Bullets / scannable lines (0–10)
  const bullets = t.split('\n').filter((line) => /^[\s•\-*▪]/.test(line.trim())).length
  const bulletScore = Math.min(10, bullets * 1.1)

  // 6. Professional keyword + action verb richness (0–10)
  let rich = 0
  for (const k of ATS_KEYWORDS) {
    if (lower.includes(k)) rich++
  }
  for (const v of ACTION_VERBS) {
    if (lower.includes(v)) rich++
  }
  const keywordScore = Math.min(10, rich * 0.85)

  const raw = lengthScore + structureScore + contactScore + metricsScore + bulletScore + keywordScore
  return Math.max(0, Math.min(100, Math.round(raw)))
}

/**
 * Higher = more generic / AI-templated phrasing.
 * Quality bar: specific, metric-heavy, varied writing lowers risk; buzzwords and clichés raise it.
 */
export function computeAiDetectionSignals(text) {
  const t = normalize(text)
  const factors = []
  if (!t) return { score: 0, factors: ['Add resume content to analyze.'] }

  const lower = t.toLowerCase()
  const wc = wordCount(t)

  let risk = 14

  let buzz = 0
  for (const w of AI_BUZZWORDS) {
    if (lower.includes(w)) buzz++
  }
  if (buzz >= 5) {
    risk += 28
    factors.push('Heavy use of AI-common buzzwords')
  } else if (buzz >= 3) {
    risk += 18
    factors.push('Several generic buzzwords detected')
  } else if (buzz >= 1) {
    risk += 8
    factors.push('Some templated phrasing')
  }

  const lines = t.split('\n').filter((l) => l.trim().length > 10)
  let genericOpeners = 0
  for (const line of lines.slice(0, 45)) {
    for (const re of GENERIC_OPENERS) {
      if (re.test(line.trim())) {
        genericOpeners++
        break
      }
    }
  }
  if (genericOpeners >= 6) {
    risk += 16
    factors.push('Many generic duty-style lines')
  } else if (genericOpeners >= 3) {
    risk += 10
  }

  const varStd = sentenceLengthVariance(t)
  if (varStd > 0 && varStd < 3.5 && wc > 100) {
    risk += 14
    factors.push('Sentence length very uniform — reads templated')
  } else if (varStd >= 8 && wc > 80) {
    risk -= 8
    factors.push('Good variation in sentence structure')
  }

  const cliché = (t.match(/\b(I am a|I have a proven|results-oriented|detail-oriented|team player|think outside)\b/gi) || []).length
  if (cliché >= 3) {
    risk += 16
    factors.push('Repeated résumé clichés')
  } else if (cliché >= 1) {
    risk += 6
  }

  const metricCount = (t.match(/\d/g) || []).length
  const hasStrongMetrics = metricCount >= 8 && /\d+\s*%|\$\d/.test(t)
  if (wc > 100 && !/\d/.test(t)) {
    risk += 18
    factors.push('Almost no numbers — reads vague or AI-filled')
  } else if (hasStrongMetrics && wc > 120) {
    risk -= 12
    factors.push('Concrete metrics and specifics strengthen authenticity')
  } else if (metricCount >= 4 && wc > 80) {
    risk -= 6
    factors.push('Some quantified outcomes present')
  }

  if (wc < 90) {
    risk += 6
    factors.push('Very short text — hard to judge; expand with real examples')
  }

  if (factors.length === 0) {
    factors.push('No strong AI-template signals detected')
  }

  const score = Math.max(0, Math.min(100, Math.round(risk)))
  return { score, factors }
}

/**
 * @param {string} text
 */
export function buildSuggestions(text, atsScore, aiRisk) {
  const t = normalize(text)
  const suggestions = []
  if (wordCount(t) < 120) {
    suggestions.push('Add more detail — aim for at least ~150 words with concrete outcomes.')
  }
  if (!/\b[\w.%+-]+@[\w.-]+\.[a-z]{2,}\b/i.test(t)) {
    suggestions.push('Include a clear email in the header for ATS parsers.')
  }
  if (!(t.match(/\d+\s*%|\$\s*[\d,]+/g) || []).length) {
    suggestions.push('Add measurable impact (%, $, time saved, scale).')
  }
  const sections = SECTION_PATTERNS.filter((s) => s.re.test(t)).map((s) => s.name)
  if (!sections.includes('Skills')) {
    suggestions.push('Add a dedicated Skills section with tools and frameworks.')
  }
  if (aiRisk > 55) {
    suggestions.push('Replace buzzwords with specific projects, tools, and measurable results.')
  }
  if (atsScore < 55) {
    suggestions.push('Strengthen structure: clear sections, bullets, and role-relevant keywords.')
  }
  return suggestions.slice(0, 6)
}

/**
 * @param {string} text
 */
export function analyzeResumeText(text) {
  const atsScore = computeAtsScore(text)
  const ai = computeAiDetectionSignals(text)
  const suggestions = buildSuggestions(text, atsScore, ai.score)

  const sectionsFound = SECTION_PATTERNS.filter((s) => s.re.test(text)).map((s) => s.name)

  return {
    atsScore,
    aiLikelihoodScore: ai.score,
    aiFactors: ai.factors,
    sectionsFound,
    suggestions,
    wordCount: wordCount(normalize(text)),
  }
}
