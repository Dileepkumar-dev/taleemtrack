import type { EligibilityCheck, Scholarship, StudentProfile } from '../types'

function educationRank(level: string): number {
  const order = [
    'Intermediate / A-Levels',
    'Bachelor ( pursuing )',
    "Bachelor's Degree",
    'Master ( pursuing )',
    "Master's Degree",
    'PhD',
  ]
  return order.indexOf(level)
}

export function checkEligibility(s: Scholarship, p: StudentProfile): EligibilityCheck {
  const reasons: EligibilityCheck['reasons'] = []

  const levelOk =
    p.educationLevel !== '' && s.criteria.educationLevels.includes(p.educationLevel)
  reasons.push({
    label: 'Education level',
    ok: levelOk,
    detail: levelOk
      ? `Your level (${p.educationLevel}) is accepted for this scholarship.`
      : p.educationLevel === ''
        ? 'Add your education level in your profile to check this.'
        : `This scholarship accepts: ${s.criteria.educationLevels.join(', ')}. Your level is ${p.educationLevel}.`,
  })

  const cgpa = parseFloat(p.cgpa)
  const cgpaOk = !isNaN(cgpa) && cgpa >= s.criteria.minCgpa
  reasons.push({
    label: 'Minimum CGPA',
    ok: cgpaOk,
    detail: cgpaOk
      ? `Your CGPA of ${cgpa.toFixed(2)} meets the minimum of ${s.criteria.minCgpa.toFixed(1)}.`
      : p.cgpa === '' || isNaN(cgpa)
        ? 'Add your CGPA in your profile to check this.'
        : `This scholarship requires a CGPA of ${s.criteria.minCgpa.toFixed(1)} or higher. Yours: ${p.cgpa}.`,
  })

  const income = parseFloat(p.familyIncome)
  const incomeOk = !isNaN(income) && income <= s.criteria.maxFamilyIncome
  reasons.push({
    label: 'Family income limit',
    ok: incomeOk,
    detail: incomeOk
      ? `Your monthly family income fits within the ${s.criteria.maxFamilyIncome.toLocaleString()} limit (demo).`
      : p.familyIncome === '' || isNaN(income)
        ? 'Add your monthly family income in your profile to check this.'
        : `This demo scholarship has a family income limit of ${s.criteria.maxFamilyIncome.toLocaleString()} per month. Yours: ${p.familyIncome}.`,
  })

  let fieldsOk = true
  let fieldsDetail = 'No specific field of study restriction for this scholarship.'
  if (s.criteria.fields && s.criteria.fields.length > 0) {
    if (p.degree.trim() === '') {
      fieldsOk = false
      fieldsDetail = 'Add your degree / field of study in your profile to check this.'
    } else {
      const degreeLower = p.degree.trim().toLowerCase()
      fieldsOk = s.criteria.fields.some((f) => degreeLower.includes(f.toLowerCase()))
      fieldsDetail = fieldsOk
        ? `Your degree (${p.degree}) matches one of the accepted fields.`
        : `This scholarship is limited to: ${s.criteria.fields.join(', ')}. Your degree: ${p.degree}.`
    }
  }
  reasons.push({ label: 'Field of study', ok: fieldsOk, detail: fieldsDetail })

  return { eligible: reasons.every((r) => r.ok), reasons }
}

export function profileCompletion(p: StudentProfile): number {
  const fields = [p.fullName, p.email, p.educationLevel, p.degree, p.university, p.cgpa, p.familyIncome]
  const filled = fields.filter((v) => v.trim() !== '').length
  return Math.round((filled / fields.length) * 100)
}

export function isStrongerLevel(a: string, b: string): boolean {
  return educationRank(a) > educationRank(b)
}
