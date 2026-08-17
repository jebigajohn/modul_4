import { axiosPublic } from '../../utils/AxiosConfig'

function MyForm() {
  const personQty = ['1', '2', '3', '4', '5', '6', '7', '8']

  const times: string[] = []
  for (let hour = 17; hour <= 21; hour++) {
    for (let min of [0, 30]) {
      if (hour === 21 && min > 30) continue
      times.push(`
        ${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`)
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const bookingData = Object.fromEntries(formData.entries())

    try {
      const resp = await axiosPublic.post('/api/booking', bookingData)
      console.log(resp.data)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid w-full gap-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input name="username" placeholder="Name" />
        <input name="email" type="email" placeholder="Email" />
        <input name="phone" placeholder="Phone" />

        <select name="people" defaultValue="1">
          {personQty.map((person, index) => (
            <option key={index} value={person}>
              {person} People
            </option>
          ))}
        </select>

        <input name="date" type="date" />
        <select name="time" defaultValue="17:00">
          {times.map((time, index) => (
            <option key={index} value={time}>
              {time}
            </option>
          ))}
        </select>
      </div>
      <button type="submit">Book now</button>
    </form>
  )
}

export default MyForm
