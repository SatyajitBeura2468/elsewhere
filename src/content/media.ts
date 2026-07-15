import { page, section, type PageInput } from './helpers'

const media = (input: Omit<PageInput, 'service' | 'domain'>) => page({ ...input, service: 'media', domain: 'relay.media', imageKind: input.imageKind ?? 'orbital' })

export const mediaPages = [
  media({ id: 'selene-broadcast', title: 'Morning Loop: Selene District', summary: 'A six-minute public broadcast of transit, water and civic notices.', keywords: ['moon broadcast', 'selene news', 'lunar video'], duration: '06:12', related: ['selene-district'], content: [section('Programme notes', 'Recorded in Dome Two on 15 July 2026. Includes south-loop delays and the return of household water allocation.')] }),
  media({ id: 'mission-transmission', title: 'Apollo Contingency Channel — Restored Extract', summary: 'A restored audio-visual transcript from the Apollo 11 communications hold.', keywords: ['apollo 11 video', 'mission transmission', 'armstrong audio'], duration: '03:47', required: ['apollo-conflict'], unlocks: ['transmission-viewed'], related: ['apollo-surface-log'], imageKind: 'moon' }),
  media({ id: 'selene-tourism', title: 'Three Quiet Days in Selene', summary: 'A municipal tourism film about gardens, public galleries and low-gravity sport.', keywords: ['moon tourism', 'selene travel', 'lunar holiday'], duration: '02:24', related: ['selene-district', 'low-gravity-league'] }),
  media({ id: 'signal-visualisation', title: 'Signal Event One: Geometric Sequence', summary: 'Academy visualisation of the prime and ratio segments in the 1973 transmission.', keywords: ['signal visualisation', '1973 signal video', 'science'], duration: '04:09', related: ['signal-1973', 'raw-telemetry'], imageKind: 'signal' }),
  media({ id: 'relay-safety', title: 'Public Relay Safety Film No. 8', summary: 'A 1999 information film about household relay batteries and storm outages.', keywords: ['public information film', 'retro technology', 'network safety'], duration: '05:16', imageKind: 'city' }),
  media({ id: 'far-side-doc', title: 'The Boundary That Moves', summary: 'An independent documentary excerpt examining inconsistent far-side survey markers.', keywords: ['far side documentary', 'lunar exclusion zone', 'moon mystery'], duration: '08:02', required: ['far-side-found'], related: ['far-side-zone', 'lunar-audit'], imageKind: 'moon' }),
]
