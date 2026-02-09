import locationSVG from 'Assets/location-pin-svgrepo-com.svg'
import windSVG from 'Assets/wind-2-svgrepo-com.svg'
import humiditySVG from 'Assets/humidity-svgrepo-com.svg'
import * as styles from './weatherCard.module.css'

const div = document.createElement('div')
const p = document.createElement('p')
const span = document.createElement('span')
const img = document.createElement('img')

export function createWeatherCardDOM({ loading = false, container, data, UNITS }) {
  container.textContent = ''

  const weatherCard = div.cloneNode()
  weatherCard.classList.add(styles.weatherCard)

  if (!data) {
    if (!loading) {
      const noData = div.cloneNode()
      noData.classList.add(styles.noData)
      noData.textContent = 'Weather data not available for this city !!'
      weatherCard.append(noData)
    } else {
      const loader = div.cloneNode()
      loader.classList.add(styles.loader)
      loader.textContent = 'LOADING..'
      weatherCard.append(loader)
    }
  } else {
    const locationWrapper = div.cloneNode()
    const locationName = span.cloneNode()
    const locationIcon = img.cloneNode()

    const tempWrapper = div.cloneNode()
    const actualTemp = div.cloneNode()
    const feelsLike = div.cloneNode()

    const weatherWrapper = div.cloneNode()
    const mainWrapper = div.cloneNode()
    const main = p.cloneNode()
    const mainIcon = img.cloneNode()
    const mainIconLarge = img.cloneNode()
    const windWrapper = div.cloneNode()
    const windSpeed = p.cloneNode()
    const windIcon = img.cloneNode()
    const humidityWrapper = div.cloneNode()
    const humidity = p.cloneNode()
    const humidityIcon = img.cloneNode()

    locationWrapper.classList.add(styles.locationWrapper)
    tempWrapper.classList.add(styles.tempWrapper)
    weatherWrapper.classList.add(styles.weatherWrapper)
    mainIconLarge.classList.add(styles.mainIcon_large)

    locationIcon.src = locationSVG
    locationName.textContent = data.name
    actualTemp.textContent = `${Math.round(data.main.temp)}${UNITS === 'metric' ? '°C' : '°F'}`
    feelsLike.textContent = `Feels like ${Math.round(data.main.feels_like)}${UNITS === 'metric' ? '°C' : '°F'}`
    main.textContent = data.weather.main
    mainIcon.src = data.weather.icon
    mainIconLarge.src = data.weather.icon
    windSpeed.textContent = `${data.wind.speed} ${UNITS === 'metric' ? 'm/s' : 'mph'}`
    windIcon.src = windSVG
    humidity.textContent = `${data.main.humidity}% humidity`
    humidityIcon.src = humiditySVG

    locationWrapper.append(locationIcon, locationName)
    tempWrapper.append(actualTemp, feelsLike)
    mainWrapper.append(mainIcon, main)
    windWrapper.append(windIcon, windSpeed)
    humidityWrapper.append(humidityIcon, humidity)
    weatherWrapper.append(mainWrapper, windWrapper, humidityWrapper)
    weatherCard.append(locationWrapper, tempWrapper, weatherWrapper, mainIconLarge)
  }
  container.appendChild(weatherCard)
}

export function showLoader(container) {
  createWeatherCardDOM({ loading: true, container })
}

export function createBackgroundDOM({ container, gifImage }) {
  container.style.backgroundImage = `url("${gifImage.url}")`
  container.style.backgroundRepeat = 'no-repeat'
  container.style.backgroundSize = 'cover'
  container.style.backgroundPosition = 'center'
}
