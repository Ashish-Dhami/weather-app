const API_KEY = '7c19479f21a089bc2821f199dacb7a19'
const GIPHY_KEY = 'bb2006d9d3454578be1a99cfad65913d'

export async function getWeatherData(city, units='metric') {
  let weatherData
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${units}`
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

export async function getWeatherBackground(tag) {
  let gif
  try {
    const url = `https://api.giphy.com/v1/gifs/random?api_key=${GIPHY_KEY}&tag=${tag}`
    const res = await fetch(url)
    if (!res.ok) throw new Error(`Response status: ${res.status}`)
    gif = await res.json()
  } catch (err) {
    console.error(err)
  }
  return gif
}
