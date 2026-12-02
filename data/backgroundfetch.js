export { setBackGround, setUnsplashAPIKey, getUnsplashAPIKey, hasUnsplashAPIKey }

// API keys are intentionally kept in the ignored, machine-local data.js file.
// A fresh clone may not have one, so keep the dashboard usable without it.
let unSplashAPI = ''
try {
    ({ unSplashAPI } = await import('./data.js'))
} catch (error) {
    if (error?.code !== 'ERR_MODULE_NOT_FOUND' && error?.name !== 'TypeError') {
        console.warn('Unsplash configuration is unavailable; using the default background.', error)
    }
}
unSplashAPI = localStorage.getItem('unsplash-api-key') ?? unSplashAPI

function setUnsplashAPIKey(value) {
    unSplashAPI = value.trim()
    localStorage.setItem('unsplash-api-key', unSplashAPI)
}

function hasUnsplashAPIKey() {
    return Boolean(unSplashAPI)
}

function getUnsplashAPIKey() {
    return unSplashAPI
}

let backGroundUrl = ``
let backgroundAuthorString = ''

//////////////////////set background of Body////////////////////////
async function setBackGround() {
    try {
        backGroundUrl = await onloadFetchBg()
        document.body.style.backgroundImage = `url('${backGroundUrl}')`
        document.getElementById('author').innerHTML = backgroundAuthorString
    } catch (error) {
        console.warn('Could not load an Unsplash background.', error)
        document.body.style.backgroundImage = 'linear-gradient(135deg, #16324f, #2f6690, #3a7d8c)'
        document.getElementById('author').textContent = 'Add API keys in settings to enable live backgrounds.'
    }
}


/////////////////ONLOAD FETCH BG & place in LET/////////////////////////
async function onloadFetchBg() {
    if (!unSplashAPI) throw new Error('Unsplash API key is not configured.')
    const baseURL = `https://api.unsplash.com/photos/random?orientation=landscape&client_id=${unSplashAPI}&query=nature`
    
    const fetchedData = await fetch(baseURL)
    if (!fetchedData.ok) throw new Error(`Unsplash returned ${fetchedData.status}.`)
    const dataPromise = await fetchedData.json()
    backgroundAuthorString = `Photo by <a href='${dataPromise.user.links.html}' alt='${dataPromise.user.name}'s Unsplash profile page' target='_blank'>${dataPromise.user.name}</a> 
            on <a href='https://unsplash.com/?utm_source=personal-dashboard&utm_medium=referral' alt='link to Unsplash homepage' target='_blank'>Unsplash</a>`

    return dataPromise.urls.full
}



    /* https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=nature */
    /* https://api.unsplash.com/photos/random?orientation=landscape&client_id=-_WaTkHs23f_trveYoqlgf_SW6cKHl1E8acgWHKLejE&query=nature */
    /* https://apis.scrimba.com/unsplash/photos/random?orientation=landscape&query=landscapes,nature&topic=wallpapers */
