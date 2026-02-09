import './styles.css'
import { getWeatherData, getWeatherBackground } from '@services/weatherService'
import { createWeatherCardDOM, createBackgroundDOM, showLoader } from '@components/weatherCard'

const container = document.querySelector('.container')
const form = document.querySelector('.details')
const location = document.getElementById('location')
const locationError = document.querySelector('#location + span.error')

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
  const data = await getWeatherData(location.value.trim())
  const gif = await getWeatherBackground(data.weather.description)
  createBackgroundDOM({ container, gifImage: gif.data.images.original })
  createWeatherCardDOM({ container, data })
  form.reset()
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

  form.addEventListener('submit', handleSubmit)
  location.value = 'London'
  handleSubmit()
}

init()

// TODO: toggle displaying the data in Fahrenheit or Celsius
// TODO: algolia search for a specific location

// TODO: bathing
