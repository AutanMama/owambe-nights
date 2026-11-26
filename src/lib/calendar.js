// Builds an .ics file so the ticket can be added to any calendar app.
function stamp(date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

export function downloadCalendarFile(booking) {
  const start = new Date(booking.event.date)
  const end = new Date(start.getTime() + 6 * 60 * 60 * 1000)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Owambe Nights//Tickets//EN',
    'BEGIN:VEVENT',
    `UID:${booking.id}@owambe-nights`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${booking.event.title}`,
    `LOCATION:${booking.event.venue}\\, ${booking.event.area}\\, Lagos`,
    `DESCRIPTION:Booking ${booking.id}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${booking.event.id}.ics`
  a.click()
  URL.revokeObjectURL(url)
}
