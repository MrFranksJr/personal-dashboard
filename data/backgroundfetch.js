export { setBackGround, setUnsplashAPIKey, getUnsplashAPIKey, hasUnsplashAPIKey }

let unSplashAPI = localStorage.getItem('unsplash-api-key') || ''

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
const localBackgroundManifestUrl = './images/backgrounds/manifest.json'

//////////////////////set background of Body////////////////////////
async function setBackGround() {
    if (getBackgroundSource() === 'local') {
        try {
            const localBackground = await getRandomLocalBackground()
            backGroundUrl = localBackground.url
            document.body.style.backgroundImage = `url('${backGroundUrl}')`
            document.getElementById('author').textContent = formatLocalBackgroundDetails(localBackground)
        } catch (error) {
            showBackgroundUnavailable(error)
        }
        return
    }

    try {
        backGroundUrl = await onloadFetchBg()
        document.body.style.backgroundImage = `url('${backGroundUrl}')`
        document.getElementById('author').innerHTML = backgroundAuthorString
    } catch (error) {
        console.warn('Could not load an Unsplash background; trying a local background.', error)
        try {
            const localBackground = await getRandomLocalBackground()
            backGroundUrl = localBackground.url
            document.body.style.backgroundImage = `url('${backGroundUrl}')`
            document.getElementById('author').textContent = formatLocalBackgroundDetails(localBackground)
        } catch (localError) {
            showBackgroundUnavailable(localError)
        }
    }
}

function getBackgroundSource() {
    const savedSource = localStorage.getItem('background-source')
    if (!savedSource) return 'unsplash'

    try {
        return JSON.parse(savedSource)
    } catch {
        return savedSource
    }
}

function showBackgroundUnavailable(error) {
    console.warn('Could not load a local background.', error)
    document.body.style.backgroundImage = 'linear-gradient(135deg, #16324f, #2f6690, #3a7d8c)'
    document.getElementById('author').textContent = 'Add photos to your local collection in images/backgrounds.'
}

async function getRandomLocalBackground() {
    const response = await fetch(localBackgroundManifestUrl)
    if (!response.ok) throw new Error(`Could not read local background manifest (${response.status}).`)

    const backgrounds = await response.json()
    if (!Array.isArray(backgrounds) || backgrounds.length === 0) {
        throw new Error('No local backgrounds are listed in the manifest.')
    }

    const background = backgrounds[Math.floor(Math.random() * backgrounds.length)]
    if (!background || typeof background.file !== 'string' || background.file.includes('/') || background.file.includes('\\')) {
        throw new Error('The local background manifest contains an invalid filename.')
    }
    return {
        ...background,
        url: `./images/backgrounds/${encodeURIComponent(background.file)}`
    }
}

function formatLocalBackgroundDetails(background) {
    const details = [background.location]
    if (background.date) {
        const date = new Date(`${background.date}T00:00:00`)
        details.push(Number.isNaN(date.getTime()) ? background.date : new Intl.DateTimeFormat(undefined, {
            day: 'numeric', month: 'short', year: 'numeric'
        }).format(date))
    }
    if (background.photographer) details.push(`Photo by ${background.photographer}`)
    return details.filter(Boolean).join(' · ') || 'Local background'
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
