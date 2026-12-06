import {fetchWeather, geoError, loadCachedWeather, locationOptions} from "./weatherfetch.js"
import {fetchCrypto} from "./cryptofetch.js"
import {defaultCoins} from "./coins.js"

export { setupMemory }

function getSavedBackgroundSource() {
    const savedSource = localStorage.getItem('background-source')
    if (!savedSource) return 'unsplash'

    try {
        return JSON.parse(savedSource)
    } catch {
        return savedSource
    }
}

function setupMemory() {
    loadCachedWeather()
    const lastTime = localStorage.getItem('last-weather-time')
    const thirtyMinutes = 30 * 60 * 1000

    if (localStorage.getItem('has-preferences')) {
        fetchCrypto(JSON.parse(localStorage.getItem('crypto-assets')), JSON.parse(localStorage.getItem('vs_currency')))
        
        if (!lastTime || (Date.now() - lastTime > thirtyMinutes)) {
            navigator.geolocation.getCurrentPosition(fetchWeather, geoError, locationOptions)
        }

        document.getElementById('quit-date').value = localStorage.getItem('quit-date') || ''
        document.getElementById('currency-list').value = JSON.parse(localStorage.getItem('vs_currency'))
        document.getElementById('measurement-list').value = JSON.parse(localStorage.getItem('units'))
        document.getElementById('background-source').value = getSavedBackgroundSource()
    } else {
         //load default coins
         localStorage.setItem('crypto-assets', JSON.stringify(defaultCoins))
         document.getElementById('quit-date').value = localStorage.getItem('quit-date') || ''
         //set default to euros
         localStorage.setItem('vs_currency', JSON.stringify('eur'))
         //set default to metric
         localStorage.setItem('units', JSON.stringify('metric'))
         //set dropdown values
         document.getElementById('currency-list').value = JSON.parse(localStorage.getItem('vs_currency'))
         document.getElementById('measurement-list').value = JSON.parse(localStorage.getItem('units'))
         document.getElementById('background-source').value = getSavedBackgroundSource()
         jQuery(function($) {
            $(".chosen-select").val('btc').trigger("chosen:updated");
          })
         //launch fetchCrypto function
         fetchCrypto(JSON.parse(localStorage.getItem('crypto-assets')), JSON.parse(localStorage.getItem('vs_currency')))

         localStorage.setItem('has-preferences', JSON.stringify('true'))
    }
}
