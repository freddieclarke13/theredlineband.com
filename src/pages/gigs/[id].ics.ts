import { shows } from '../../shows'

export function getStaticPaths() {
  return shows.map(show => ({ params: { id: show.id }, props: { show } }))
}

function timestamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z')
}

function escapeText(text: string) {
  return text.replace(/([\\,;])/g, '\\$1').replace(/\r?\n/g, '\\n')
}

export function GET({ props }: { props: { show: typeof shows[number] } }) {
  const { id, start, venue, city } = props.show
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Redline//Shows//EN',
    'BEGIN:VEVENT',
    `UID:${id}@theredlineband.com`,
    `DTSTAMP:${timestamp(new Date())}`,
    `DTSTART:${timestamp(new Date(start))}`,
    `SUMMARY:The Redline at ${escapeText(venue)}`,
    `LOCATION:${escapeText([venue, props.show.address.streetAddress, city].join(', '))}`,
    `URL:https://theredlineband.com/gigs/${id}/`,
    'END:VEVENT', 'END:VCALENDAR', ''
  ]
  return new Response(lines.join('\r\n'), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } })
}
