import './styles.css'
import { getWeatherData, getWeatherBackground } from 'Services/weatherService'
import { createWeatherCardDOM, createBackgroundDOM, showLoader } from 'Components/weatherCard'
import autocompleteCities from 'Components/autocompleteCities'

const container = document.querySelector('.container')
const form = document.querySelector('.details')
const location = document.getElementById('location')
const locationError = document.querySelector('#location + span.error')
const toggleUnits = document.querySelector('.units')
let UNITS = 'metric'

const fields = [
  {
    elem: location,
    errorElem: locationError,
    rules: { valueMissing: 'Location is required' },
  },
]

function showError(field) {
  Object.entries(field.rules).some(([rule, message]) => {
    if (field.elem.validity[rule]) {
      field.elem.setCustomValidity(message)
      field.errorElem.textContent = message
      return true
    }
    return false
  })
}
async function handleSubmit(e) {
  if (e) e.preventDefault()
  if (!form.checkValidity() || !location.value?.trim()) {
    form.reportValidity()
    return
  }
  showLoader(container)
  const data = await getWeatherData(location.value.trim(), UNITS)
  if (data) {
    const gif = await getWeatherBackground(data.weather.description)
    createBackgroundDOM({ container, gifImage: gif.data.images.original })
  }
  createWeatherCardDOM({ container, data, UNITS })
}

function init() {
  fields.forEach((field) => {
    field.elem.addEventListener('input', () => {
      field.elem.setCustomValidity('')
      if (field.elem.checkValidity()) {
        field.errorElem.textContent = ''
      } else {
        showError(field)
      }
    })
  })
  autocompleteCities(location.id, handleSubmit)
  form.addEventListener('submit', handleSubmit)
  toggleUnits.addEventListener('click', (e) => {
    if (e.target && e.target.matches('input[type="radio"]')) {
      if (e.target.value !== UNITS) {
        UNITS = e.target.value
        handleSubmit()
      }
    }
  })
  location.value = 'London'
  handleSubmit()
}

init()
