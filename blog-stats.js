(() => {
  const panel = document.getElementById('stats')
  const id = panel?.dataset.id
  if (!id || location.hostname !== 'pancochea.github.io') return
  const key = 'pol.stats.v1'
  const lifetime = 180 * 86400
  const preferences = document.getElementById('privacy')
  preferences.hidden = false
  preferences.onclick = () => {
    panel.hidden = !panel.hidden
    if (!panel.hidden) document.getElementById('decline').focus()
  }
  function choice() {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (saved?.until > Date.now() && typeof saved.allow === 'boolean') return saved.allow
    } catch {}
  }
  let active = false
  function apply(allow) {
    panel.hidden = allow !== undefined
    window['ga-disable-' + id] = !allow
    if (!allow) {
      for (const name of ['_ga', '_ga_' + id.slice(2)]) {
        document.cookie = name + '=; Path=/; Max-Age=0; Secure; SameSite=Lax'
      }
      if (active) location.reload()
      return
    }
    if (active) return
    active = true
    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
    gtag('js', new Date())
    const language = document.documentElement.lang
    gtag('config',id,{cookie_domain:'none',cookie_expires:lifetime,cookie_update:false,
      allow_google_signals:false,allow_ad_personalization_signals:false,content_group:language})
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id
    document.head.appendChild(script)
    const end = document.querySelector('article .copy + .back')
    if (end && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting) && !window['ga-disable-' + id]) {
          observer.disconnect()
          gtag('event','article_end',{article_language:language})
        }
      })
      observer.observe(end)
    }
  }
  function save(allow) {
    try { localStorage.setItem(key,JSON.stringify({allow,until:Date.now()+lifetime*1000})) } catch {}
    apply(allow)
  }
  document.getElementById('allow').onclick = () => save(true)
  document.getElementById('decline').onclick = () => save(false)
  window.addEventListener('storage',e => { if (!e.key || e.key === key) apply(choice()) })
  window.addEventListener('pageshow',e => { if (e.persisted) apply(choice()) })
  apply(choice())
})()
