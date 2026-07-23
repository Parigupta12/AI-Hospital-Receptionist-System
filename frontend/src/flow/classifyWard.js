/**
 * Rule-based ward routing (simulates an LLM classification step).
 * Order: Emergency (highest urgency) → Mental Health → General (default).
 */

const EMERGENCY_KEYWORDS = [
  'pain',
  'blood',
  'accident',
  'injury',
  'chest',
]

const MENTAL_HEALTH_KEYWORDS = ['stress', 'anxiety', 'depression']

export const WARDS = {
  EMERGENCY: 'Emergency Ward',
  MENTAL_HEALTH: 'Mental Health Ward',
  GENERAL: 'General Ward',
}

/**
 * @param {string} text
 * @returns {string} One of WARDS values
 */
export function classifyWard(text) {
  const lower = text.toLowerCase()

  if (EMERGENCY_KEYWORDS.some((k) => lower.includes(k))) {
    return WARDS.EMERGENCY
  }
  if (MENTAL_HEALTH_KEYWORDS.some((k) => lower.includes(k))) {
    return WARDS.MENTAL_HEALTH
  }
  return WARDS.GENERAL
}
