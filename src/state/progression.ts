import type { IntegrityStage, ParallelIdentity, VisitorProgress } from '../types'

export function integrityStage(progress: VisitorProgress): IntegrityStage {
  const count = progress.discoveries.length
  if (count >= 12) return 'External contact'
  if (count >= 9) return 'Timeline overlap'
  if (count >= 6) return 'Observer recognition'
  if (count >= 4) return 'Cross-index activity'
  if (count >= 2) return 'Minor discrepancy'
  return 'Stable'
}

export function integrityPercent(progress: VisitorProgress) {
  return Math.min(100, 8 + progress.discoveries.length * 7)
}

export function deterministicIdentity(nickname: string, city: string, interest: string, observerNumber: string): ParallelIdentity {
  const source = `${nickname}|${city}|${interest}`.toLowerCase()
  let seed = 7
  for (const character of source) seed = (seed * 31 + character.charCodeAt(0)) >>> 0
  const roles = ['Atmospheric Signal Analyst', 'Civic Network Cartographer', 'Orbital Communications Apprentice', 'Lunar Materials Research Fellow', 'Public Transit Systems Engineer', 'Deep-Space Archive Technician', 'Agricultural Climate Systems Researcher', 'Off-world Policy Correspondent']
  const institutions = ['Indian Distributed Astronomy Programme', 'Common Atlas Cooperative', 'Selene Municipal Works', 'Joint Lunar Materials Office', 'Orbital Relay Standards Board', 'Meridian Public Archive']
  const specialties = ['relay timing under monsoon interference', 'pressure-sector accessibility maps', 'low-band observatory calibration', 'regolith fatigue inspection', 'public-network continuity', 'municipal climate telemetry']
  const statuses = ['Active civic record', 'Transferred off-world', 'Record sealed pending review', 'Identity disputed', 'Active observer', 'No corresponding citizen record']
  const role = roles[seed % roles.length]
  const institution = institutions[(seed >>> 3) % institutions.length]
  const specialty = specialties[(seed >>> 6) % specialties.length]
  const rare = seed % 11 === 0 || /signal|moon|archive|space/i.test(interest)
  const status = rare ? statuses[2 + ((seed >>> 9) % 4)] : statuses[seed % 2]
  const identifier = `B19-${String(seed % 100000).padStart(5, '0')}-${observerNumber.slice(-3)}`
  return {
    nickname: nickname.trim(), city: city.trim(), interest: interest.trim(), occupation: role, institution,
    location: seed % 5 === 0 ? 'Selene Civic District, Moon' : city.trim(), specialty, status, identifier, timeline: 'B-19',
    biography: `${nickname.trim()} entered the ${institution} through its regional training scheme and now works on ${specialty}. The public record connects this identity to ${city.trim()}, though one transfer entry uses an observer code instead of a civic address.`,
  }
}
