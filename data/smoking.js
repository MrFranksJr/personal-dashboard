const milestones = [
    { from: 0, timing: 'Within 20 minutes', text: 'Your heart rate begins to drop toward its normal level.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 0, timing: 'Within 8 hours', text: 'Carbon monoxide in your blood falls by about half, and oxygen levels begin to recover.', source: 'NHS', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
    { from: 1, timing: 'Within 24 hours', text: 'Carbon monoxide is clearing from your body; your lungs begin clearing mucus and other smoking debris.', source: 'NHS', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
    { from: 1, timing: 'Around 48 hours', text: 'Carbon monoxide levels can reach those of a non-smoker. Taste and smell may begin to improve.', source: 'NHS', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
    { from: 3, timing: 'Around 72 hours', text: 'The bronchial tubes begin to relax. Breathing may feel easier and energy may increase.', source: 'NHS', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
    { from: 14, timing: '2 to 12 weeks', text: 'Circulation improves, helping blood reach your heart and muscles. Physical activity may feel easier.', source: 'NHS', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
    { from: 14, timing: '2 weeks to 3 months', text: 'Lung function begins to improve, and the risk of a heart attack starts to fall.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 90, timing: '1 to 12 months', text: 'Coughing and shortness of breath decrease as your lungs continue to recover.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 90, timing: '3 to 9 months', text: 'Coughing, wheezing, and breathing problems can improve; lung function may increase by up to 10%.', source: 'NHS', url: 'https://www.nhs.uk/better-health/quit-smoking/' },
    { from: 365, timing: '1 to 2 years', text: 'The risk of a heart attack drops sharply compared with continuing to smoke.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 1095, timing: '3 to 6 years', text: 'The added risk of coronary heart disease falls by about half compared with continuing to smoke.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 1825, timing: '5 to 10 years', text: 'The added risk of cancers of the mouth, throat, and voice box falls by about half. Stroke risk also decreases.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 3650, timing: '10 to 15 years', text: 'The added risk of lung cancer is about half that of someone who continues to smoke. Risks for several other cancers also decrease.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 5475, timing: 'Around 15 years', text: 'Your risk of coronary heart disease approaches that of someone who does not smoke.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' },
    { from: 7300, timing: 'Around 20 years', text: 'The added risks of cancers of the mouth, throat, voice box, and pancreas approach those of someone who does not smoke.', source: 'CDC', url: 'https://www.cdc.gov/tobacco/about/benefits-of-quitting.html' }
]

export { renderSmokeFreeMessage }

function renderSmokeFreeMessage() {
    const container = document.getElementById('lowercenter')
    const days = getDaysSmokeFree(localStorage.getItem('quit-date'))

    if (days === null) {
        container.innerHTML = `
            <article class="quit-card quit-card-empty">
                <div class="quit-heading"><i class="fa-solid fa-leaf" aria-hidden="true"></i><h2>Smoke free</h2></div>
                <p class="quit-message">Add your quit date in settings to see your smoke-free progress.</p>
            </article>
        `
        return
    }

    const currentStage = Math.max(...milestones.filter(item => days >= item.from).map(item => item.from))
    const availableMilestones = milestones.filter(item => item.from === currentStage)
    const milestone = availableMilestones[Math.floor(Math.random() * availableMilestones.length)]
    const dayLabel = days === 1 ? 'day' : 'days'

    container.innerHTML = `
        <article class="quit-card">
            <div class="quit-heading"><i class="fa-solid fa-smoking" aria-hidden="true"></i><h2>Smoke free</h2></div>
            <div class="quit-days" aria-label="${days} smoke-free ${dayLabel}">
                <span class="quit-days-count">${days}</span>
                <span class="quit-days-label">${dayLabel} smoke-free</span>
            </div>
            <div class="quit-divider" aria-hidden="true"></div>
            <div class="quit-milestone">
                <span class="quit-kicker"><i class="fa-solid fa-leaf" aria-hidden="true"></i> Your body is recovering</span>
                <h3 class="quit-timing">${milestone.timing}</h3>
                <p class="quit-message">${milestone.text}</p>
                <a class="quit-source" href="${milestone.url}" target="_blank" rel="noopener">Source: ${milestone.source}</a>
            </div>
        </article>
    `
}

function getDaysSmokeFree(value) {
    if (!value) return null
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
    if (!match) return null

    const [, year, month, day] = match.map(Number)
    const quitDate = new Date(year, month - 1, day)
    if (quitDate.getFullYear() !== year || quitDate.getMonth() !== month - 1 || quitDate.getDate() !== day) return null

    const today = new Date()
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
    const quitUtc = Date.UTC(year, month - 1, day)
    const days = Math.floor((todayUtc - quitUtc) / 86400000)
    return days >= 0 ? days : null
}
