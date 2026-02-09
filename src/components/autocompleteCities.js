import '@placekit/autocomplete-js/dist/placekit-autocomplete.css'
import placekitAutocomplete from '@placekit/autocomplete-js'

const PLACEKIT_KEY = 'pk_u56vcEaoWFSqCRM64sRKXRh8U8/EY0Y4pcx8N1hzqP8='

export default function autocompleteCities(target, onSelect) {
  const pka = placekitAutocomplete(PLACEKIT_KEY, {
    target: `#${target}`,
    types: ['city'],
    countrySelect: false,
  })
  pka.on('pick', () => onSelect()).on('error', console.error)
}
