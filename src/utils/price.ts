export function calcPrice(checkIn: string, checkOut: string, perNight: number) {
  if (!checkIn || !checkOut) return null

  const end = new Date(`${checkOut}T00:00:00Z`)
  let subtotal = 0
  for (let date = new Date(`${checkIn}T00:00:00Z`); date < end; date.setUTCDate(date.getUTCDate() + 1)) {
    const day = date.getUTCDay()
    subtotal += perNight * (day === 5 || day === 6 ? 1.2 : 1)
  }

  const cleaning = 25
  const service = subtotal * 0.14
  return { subtotal, cleaning, service, total: subtotal + cleaning + service }
}
