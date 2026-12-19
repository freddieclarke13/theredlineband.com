// Include the local UTC offset in start. Keep each id stable for calendar updates.
type Show = { id: string; start: string; venue: string; city: string; address: { streetAddress: string; addressLocality: string; addressRegion: string; postalCode: string }; tickets?: string }
const schedule: Show[] = [
  {
    id: '317-bbq-2026-12-30',
    start: '2026-12-30T19:00:00-05:00',
    venue: '317 BBQ',
    address: { streetAddress: '6320 Guilford Ave', addressLocality: 'Indianapolis', addressRegion: 'IN', postalCode: '46220' },
    city: 'Broad Ripple, Indianapolis, IN'
  }
]

export const shows = schedule.sort((a, b) => Date.parse(a.start) - Date.parse(b.start))

export function showInfo(show: Show) {
  const date = new Date(show.start)
  const timeZone = 'America/Indiana/Indianapolis'
  const day = date.toLocaleDateString('en-US', { timeZone, weekday:'short', month:'short', day:'numeric', year:'numeric' })
  const time = date.toLocaleTimeString('en-US', { timeZone, hour:'numeric', minute:'2-digit' })
  const location = [show.venue, show.address.streetAddress, show.city].join(', ')
  return {
    title: 'The Redline at ' + show.venue,
    when: day + ' · ' + time,
    path: '/gigs/' + show.id + '/',
    map: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(location)
  }
}
