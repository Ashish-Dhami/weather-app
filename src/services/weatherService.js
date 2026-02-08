const API_KEY = '7c19479f21a089bc2821f199dacb7a19'

async function getWeatherData(city) {
  let weatherData
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Response status: ${res.status}`)
    const { name, main, weather, wind } = await res.json()
    const icon = `https://openweathermap.org/payload/api/media/file/${weather[0].icon}.png`
    weatherData = { name, main, weather: { ...weather[0], icon }, wind }
  } catch (err) {
    console.error(err)
  }
  return weatherData
}

export default getWeatherData
