const DAY = 24 * 60
const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Warsaw', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })

const minutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3))

/** Minutes from `now` to the next `at` (both HH:MM), from 1 to 1440. On the night of a clock change it is an hour off. */
export function minutesUntil(at: string, now: string): number {
  return ((minutes(at) - minutes(now) + DAY - 1) % DAY) + 1
}

/** Shows Olsztyn time on the board and marks the next daily job. */
export function startBoard(board: HTMLElement) {
  const line = board.querySelector<HTMLElement>('[data-clock]')!
  const rows = [...board.querySelectorAll<HTMLElement>('[data-at]')]
  const badge = document.createElement('span')
  const update = () => {
    const now = clock.format(new Date())
    const waits = rows.map((row) => minutesUntil(row.dataset.at!, now))
    const wait = Math.min(...waits)
    rows.forEach((row, i) => row.classList.toggle('next', waits[i] === wait))
    const h = Math.floor(wait / 60)
    badge.textContent = `${line.dataset.next} ${h ? `${h} h ` : ''}${wait % 60} min`
    line.replaceChildren(`${line.dataset.clock} ${now} `, badge)
  }
  update()
  setInterval(update, 10_000)
}
