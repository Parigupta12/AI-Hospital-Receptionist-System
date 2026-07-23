/**
 * POST /submit to FastAPI backend. Always logs payload to console (webhook simulation).
 */

/**
 * @param {Object} p
 * @param {string} p.patient_name
 * @param {string} p.patient_age
 * @param {string} p.patient_query
 * @param {string} p.ward
 */
export async function submitPatient(p) {
  const payload = {
    patient_name: p.patient_name,
    patient_age: p.patient_age,
    patient_query: p.patient_query,
    ward: p.ward,
    timestamp: new Date().toISOString(),
  }

  // Webhook / backend simulation: visible in DevTools console
  console.log('[Hospital Receptionist] Outbound payload:', JSON.stringify(payload, null, 2))

  const base = import.meta.env.VITE_API_URL || 'http://localhost:8000'
  const res = await fetch(`${base.replace(/\/$/, '')}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(errText || `Request failed: ${res.status}`)
  }

  return res.json()
}
