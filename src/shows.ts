// Include the local UTC offset in start. Keep each id stable for calendar updates.
type Show = { id: string; start: string; venue: string; city: string; tickets?: string }
export const shows: Show[] = [
  {
    id: '317-bbq-2026-12-30',
    start: '2026-12-30T19:00:00-05:00',
    venue: '317 BBQ',
    city: 'Broad Ripple, Indianapolis, IN'
  }
]
