import {getFullDate, getTime, hideShowInfoModal, hideShowOptionsModal} from "./data/utils.js"
import {setBackGround, setUnsplashAPIKey, getUnsplashAPIKey, hasUnsplashAPIKey} from "./data/backgroundfetch.js"
import {fetchCrypto, getCoinList} from "./data/cryptofetch.js"
import {fetchWeather, geoError, locationOptions, weatherCityId, setOpenWeatherAPIKey, getOpenWeatherAPIKey, hasOpenWeatherAPIKey} from "./data/weatherfetch.js"
import {renderSmokeFreeMessage} from "./data/smoking.js"
import {setupMemory} from "./data/setupmemory.js"

const weatherDiv = document.getElementById('weather-div')
const infoModal = document.getElementById('info-modal')
const optionsModal = document.getElementById('options-modal')
const apiSetupModal = document.getElementById('api-setup-modal')

// Initialize app
async function init() {
    await getCoinList()
    getTime()
    document.getElementById('current-date').textContent = getFullDate()
    setupMemory()
    renderSmokeFreeMessage()
    setBackGround()
    if (!localStorage.getItem('api-setup-dismissed') && !(hasUnsplashAPIKey() && hasOpenWeatherAPIKey())) {
        openApiSetup()
    }
    
    setTimeout(() => {
        document.getElementById('crypto-div').style.backgroundColor = '#00000040'
    }, 3000)
}

// Single event delegation handler
document.addEventListener('click', e => {
    const { target } = e
    const { id } = target
    
    // Weather click
    if (target === weatherDiv && weatherCityId) {
        window.open(weatherCityId, "_blank")
        return
    }
    
    // Modal handlers
    const showingInfo = infoModal.classList.contains('show-modal')
    const showingOptions = optionsModal.classList.contains('show-modal')
    
    if (id === 'info-button') {
        hideShowInfoModal()
    } else if (id === 'options-button' && !showingOptions) {
        hideShowOptionsModal('open')
    } else if (id === 'close-options-modal') {
        hideShowOptionsModal('close')
    } else if (id === 'save-setting-btn') {
        handleSaveSettings()
    } else if (id === 'manage-api-keys') {
        document.getElementById('unsplash-api-key').value = getUnsplashAPIKey()
        document.getElementById('openweather-api-key').value = getOpenWeatherAPIKey()
        optionsModal.classList.remove('show-modal')
        openApiSetup()
    } else if (id === 'save-api-keys') {
        saveApiKeys()
    } else if (id === 'skip-api-setup') {
        localStorage.setItem('api-setup-dismissed', 'true')
        closeApiSetup()
    } else if (showingInfo && !infoModal.contains(target)) {
        hideShowInfoModal()
    }
})

document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return
    
    if (infoModal.classList.contains('show-modal')) {
        hideShowInfoModal()
    } else if (optionsModal.classList.contains('show-modal')) {
        hideShowOptionsModal('close')
    } else if (apiSetupModal.classList.contains('show-modal')) {
        localStorage.setItem('api-setup-dismissed', 'true')
        closeApiSetup()
    }
})

function handleSaveSettings() {
    const settings = {
        'crypto-assets': $('#crypto-list').val(),
        'vs_currency': document.getElementById('currency-list').value,
        'units': document.getElementById('measurement-list').value,
        'background-source': document.getElementById('background-source').value
    }

    Object.entries(settings).forEach(([key, value]) => {
        localStorage.setItem(key, JSON.stringify(value))
    })
    localStorage.setItem('quit-date', document.getElementById('quit-date').value)

    setBackGround()
    fetchCrypto(JSON.parse(localStorage.getItem('crypto-assets')), JSON.parse(localStorage.getItem('vs_currency')))
    renderSmokeFreeMessage()
    navigator.geolocation.getCurrentPosition(fetchWeather, geoError, locationOptions)
    
    // Explicitly update cache timestamp when user saves settings to ensure fresh data
    localStorage.setItem('last-weather-time', Date.now())

    const savedMsg = document.getElementById('settings-saved')
    savedMsg.style.transform = 'translateY(0px)'
    setTimeout(() => savedMsg.style.transform = 'translateY(10px)', 2000)
    setTimeout(() => savedMsg.style.transform = 'translateY(-150px)', 2200)
}

function openApiSetup() {
    document.getElementById('unsplash-api-key').value = getUnsplashAPIKey()
    document.getElementById('openweather-api-key').value = getOpenWeatherAPIKey()
    apiSetupModal.classList.add('show-modal')
    document.getElementById('bigdiv').classList.add('blurred')
    document.body.classList.add('body-blurred')
}

function closeApiSetup() {
    apiSetupModal.classList.remove('show-modal')
    document.getElementById('bigdiv').classList.remove('blurred')
    document.body.classList.remove('body-blurred')
}

function saveApiKeys() {
    setUnsplashAPIKey(document.getElementById('unsplash-api-key').value)
    setOpenWeatherAPIKey(document.getElementById('openweather-api-key').value)
    localStorage.setItem('api-setup-dismissed', 'true')
    closeApiSetup()
    setBackGround()
    navigator.geolocation.getCurrentPosition(fetchWeather, geoError, locationOptions)
}

init()
setInterval(getTime, 1000)
