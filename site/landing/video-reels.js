(() => {
  const sections = [...document.querySelectorAll('[data-reel-series]')]
  for (const section of sections) {
    const total = section.querySelector('[data-reel-series-total]') ?? section.closest('details')?.querySelector('[data-reel-series-total]')
    if (total) {
      const films = section.querySelectorAll('figure.project-trailer').length
      total.textContent = `${films} ${films === 1 ? 'film' : 'films'}`
    }
    const track = section.querySelector('.trailer-gallery')
    const browse = section.querySelector('[data-trailer-browse]')
    if (!track || !browse) continue
    const back = browse.querySelector('[data-trailer-prev]')
    const forward = browse.querySelector('[data-trailer-next]')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const end = () => track.scrollWidth - track.clientWidth
    let destination
    let settle
    function updateBrowse() {
      browse.hidden = end() <= 2
      back.setAttribute('aria-disabled', String(track.scrollLeft <= 2))
      forward.setAttribute('aria-disabled', String(track.scrollLeft >= end() - 2))
    }
    function move(direction) {
      if (end() <= 2) return
      const cards = [...track.children]
      const origin = cards[0].getBoundingClientRect().left
      const points = cards.map(card => Math.min(end(), card.getBoundingClientRect().left - origin))
      const from = destination ?? track.scrollLeft
      destination = direction === 'first' ? 0 : direction === 'last' ? end()
        : direction > 0 ? points.find(point => point > from + 2) ?? end()
        : points.reverse().find(point => point < from - 2) ?? 0
      track.scrollTo({left: destination, behavior: motion.matches ? 'instant' : 'smooth'})
      clearTimeout(settle)
      settle = setTimeout(() => { destination = undefined }, 500)
    }
    back.addEventListener('click', () => move(-1))
    forward.addEventListener('click', () => move(1))
    track.addEventListener('keydown', event => {
      if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const direction = {ArrowLeft: -1, ArrowRight: 1, Home: 'first', End: 'last'}[event.key]
      if (direction !== undefined) { event.preventDefault(); move(direction) }
    })
    track.addEventListener('scroll', () => {
      if (Math.abs(track.scrollLeft - destination) <= 2) destination = undefined
      updateBrowse()
    }, {passive: true})
    for (const type of ['pointerdown', 'wheel']) {
      track.addEventListener(type, () => { destination = undefined }, {passive: true})
    }
    window.addEventListener('resize', () => { destination = undefined; updateBrowse() })
    section.closest('details')?.addEventListener('toggle', updateBrowse)
    updateBrowse()
  }


  // Preserve links to individual reels and previously shared section anchors.
  function revealHash() {
    let key
    try { key = decodeURIComponent(location.hash.slice(1)) } catch { return }
    const target = document.getElementById(key)
    if (!target) return
    const disclosure = target.closest('details') ?? (key === 'install' ? target.querySelector('details') : null)
    if (!disclosure || disclosure.open) return
    disclosure.open = true
    requestAnimationFrame(() => target.scrollIntoView({block: 'start', behavior: 'instant'}))
  }
  window.addEventListener('hashchange', revealHash)
  document.querySelector('.tens-jump')?.addEventListener('click', event => {
    if (event.target.closest('a')?.hash === location.hash) revealHash()
  })
  revealHash()

  const dialog = document.querySelector('#reel-player')
  if (typeof dialog?.showModal !== 'function') return
  const feed = dialog.querySelector('.reel-feed')
  const stage = dialog.querySelector('.reel-stage')
  const wideTitle = dialog.querySelector('[data-reel-wide-title]')
  const meta = dialog.querySelector('[data-reel-meta]')
  const seriesTitle = dialog.querySelector('[data-reel-series-title]')
  const kicker = dialog.querySelector('[data-reel-kicker]')
  const summary = dialog.querySelector('[data-reel-summary-text]')
  const playlist = dialog.querySelector('[data-reel-playlist]')
  const wide = matchMedia('(orientation: landscape)')
  const close = dialog.querySelector('[data-reel-close]')
  const sound = dialog.querySelector('[data-reel-sound]')
  const play = dialog.querySelector('[data-reel-play]')
  const previous = dialog.querySelector('[data-reel-prev]')
  const next = dialog.querySelector('[data-reel-next]')
  const title = dialog.querySelector('[data-reel-title]')
  const count = dialog.querySelector('[data-reel-count]')
  const fallback = dialog.querySelector('[data-reel-fallback]')
  function readItem(link) {
    const card = link.closest('figure')
    return {
      link,
      name: card.querySelector('figcaption strong').textContent.trim(),
      meta: card.querySelector('figcaption span').textContent.trim(),
      summary: card.dataset.reelSummary,
      poster: card.querySelector('video')?.poster ?? card.querySelector('.trailer-frame img')?.src ?? ''
    }
  }
  let items = []
  let activeSeries = null
  let active = -1
  let opener = null
  let muted = false
  let timer
  let chromeTimer
  let touching = false
  let ticket = 0
  let pausedForScroll = false
  const clamp = n => Math.max(0, Math.min(n, items.length - 1))

  function hideChrome() {
    clearTimeout(chromeTimer)
    if (items[active]?.video.error) return
    if (document.activeElement !== close &&
        dialog.contains(document.activeElement) &&
        document.activeElement.matches(':focus-visible')) return
    dialog.classList.add('reel-chrome-hidden')
  }

  function showChrome() {
    clearTimeout(chromeTimer)
    dialog.classList.remove('reel-chrome-hidden')
    chromeTimer = setTimeout(hideChrome, 3000)
  }

  function update() {
    const item = items[active]
    if (!item) return
    if (title.textContent !== item.name) title.textContent = item.name
    const label = (active + 1) + ' / ' + items.length
      + (wide.matches ? '' : ' · Swipe for more · Tap to hide controls')
    if (count.textContent !== label) count.textContent = label
    sound.textContent = item.video.muted ? 'Unmute' : 'Mute'
    play.textContent = item.video.paused ? 'Play' : 'Pause'
    previous.disabled = active === 0
    next.disabled = active === items.length - 1
    fallback.href = item.link.href
    fallback.hidden = !item.video.error
    if (!fallback.hidden) showChrome()
  }

  function start() {
    const item = items[active]
    if (!dialog.open || !item || document.hidden) return
    const attempt = ++ticket
    const video = item.video
    const recover = error => {
      if (attempt !== ticket || !dialog.open || items[active] !== item) return
      // A swipe may not grant unmuted playback. Keep the feed usable and let
      // viewers unmute with a tap if the browser requires a fresh gesture.
      if (error?.name === 'NotAllowedError' && !video.muted) {
        muted = true
        video.muted = true
        video.play()?.catch(update)
      }
      update()
    }
    video.play()?.catch(recover)
    update()
  }

  function build() {
    if (feed.childElementCount) return
    items.forEach((item, i) => {
      const slide = document.createElement('section')
      slide.className = 'reel-slide'
      slide.setAttribute('aria-label', item.name)
      const video = document.createElement('video')
      video.playsInline = true
      video.setAttribute('playsinline', '')
      video.preload = 'none'
      video.loop = true
      video.poster = item.poster
      video.setAttribute('aria-label', item.name)
      item.video = video
      item.slide = slide
      slide.setAttribute('aria-hidden', 'true')
      for (const name of ['play', 'pause', 'error', 'volumechange']) {
        video.addEventListener(name, () => { if (items[active] === item && dialog.open) update() })
      }
      const entry = document.createElement('li')
      const choice = document.createElement('button')
      choice.type = 'button'
      const number = document.createElement('span')
      number.textContent = String(i + 1).padStart(2, '0')
      number.setAttribute('aria-hidden', 'true')
      choice.append(number, document.createTextNode(item.name))
      choice.addEventListener('click', () => {
        jump(i)
        showChrome()
      })
      item.choice = choice
      entry.append(choice)
      playlist.append(entry)
      slide.append(video)
      feed.append(slide)
    })
  }

  function select(index) {
    index = clamp(index)
    if (index === active) {
      if (pausedForScroll) { pausedForScroll = false; start() }
      return
    }
    pausedForScroll = false
    ++ticket
    for (const [i, item] of items.entries()) {
      if (i !== index) item.video.pause()
      item.slide.setAttribute('aria-hidden', String(i !== index))
      if (i === index) item.choice.setAttribute('aria-current', 'true')
      else item.choice.removeAttribute('aria-current')
    }
    active = index
    const item = items[index]
    wideTitle.textContent = item.name
    meta.textContent = item.meta
    summary.textContent = item.summary
    stage.style.setProperty('--reel-poster', 'url(' + JSON.stringify(item.poster) + ')')
    item.video.muted = muted
    if (!item.video.hasAttribute('src')) item.video.src = item.link.href
    start()
    showChrome()
  }

  function jump(index) {
    if (!dialog.open) return
    index = clamp(index)
    clearTimeout(timer)
    feed.scrollTop = index * feed.clientHeight
    select(index)
  }

  function open(event, series, index) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || dialog.open) return
    if (activeSeries !== series) {
      for (const item of items) {
        item.video.pause()
        item.video.removeAttribute('src')
        item.video.load()
      }
      feed.replaceChildren()
      playlist.replaceChildren()
      items = series.items
      activeSeries = series
      const name = series.name
      dialog.setAttribute('aria-label', 'TENS ' + name.toLowerCase())
      seriesTitle.textContent = name
      kicker.textContent = 'TENS / ' + name
    }
    build()
    try { dialog.showModal() } catch { return }
    event.preventDefault()
    opener = event.currentTarget
    document.documentElement.classList.add('reel-open')
    jump(index)
  }

  for (const section of sections) {
    const series = {
      name: section.dataset.reelSeries,
      items: [...section.querySelectorAll('.trailer-play')].map(readItem)
    }
    series.items.forEach(({link}, i) => link.addEventListener('click', event => open(event, series, i)))
  }
  feed.addEventListener('click', event => {
    if (!items[active]?.slide.contains(event.target)) return
    if (dialog.classList.contains('reel-chrome-hidden')) showChrome()
    else hideChrome()
  })
  dialog.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) showChrome()
  })
  dialog.addEventListener('focusout', event => {
    if (event.target !== close && event.target.matches(':focus-visible')) showChrome()
  })

  function settleSwipe() {
    clearTimeout(timer)
    if (touching) return
    timer = setTimeout(() => { if (dialog.open && feed.clientHeight) select(Math.round(feed.scrollTop / feed.clientHeight)) }, 95)
  }
  feed.addEventListener('touchstart', () => {
    touching = true
    clearTimeout(timer)
  }, { passive: true })
  for (const name of ['touchend', 'touchcancel']) {
    feed.addEventListener(name, event => {
      touching = event.touches.length > 0
      settleSwipe()
    }, { passive: true })
  }
  feed.addEventListener('scroll', () => {
    if (!dialog.open || !feed.clientHeight) return
    const pos = feed.scrollTop / feed.clientHeight
    const video = items[active]?.video
    if (Math.abs(pos - active) > .5 && video && !video.paused) {
      pausedForScroll = true
      ++ticket
      video.pause()
    }
    settleSwipe()
  }, { passive: true })

  close.addEventListener('click', () => dialog.close())
  dialog.addEventListener('close', () => {
    clearTimeout(timer)
    clearTimeout(chromeTimer)
    dialog.classList.remove('reel-chrome-hidden')
    ++ticket
    for (const item of items) item.video.pause()
    pausedForScroll = false
    touching = false
    active = -1
    document.documentElement.classList.remove('reel-open')
    opener?.focus({ preventScroll: true })
    opener = null
  })
  previous.addEventListener('click', () => jump(active - 1))
  next.addEventListener('click', () => jump(active + 1))
  play.addEventListener('click', () => {
    const video = items[active]?.video
    if (!video) return
    if (video.paused) start()
    else { ++ticket; video.pause() }
    update()
    showChrome()
  })
  sound.addEventListener('click', () => {
    const video = items[active]?.video
    if (!video) return
    muted = video.muted = !video.muted
    update()
    showChrome()
  })
  document.addEventListener('visibilitychange', () => {
    if (!dialog.open || !document.hidden) return
    ++ticket
    items[active]?.video.pause()
    update()
  })
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault()
      dialog.close()
      return
    }
    const key = {
      ArrowUp: active - 1, PageUp: active - 1, ArrowDown: active + 1, PageDown: active + 1,
      ...(wide.matches ? {ArrowLeft: active - 1, ArrowRight: active + 1} : {}),
      Home: 0, End: items.length - 1
    }[event.key]
    if (key !== undefined) {
      event.preventDefault()
      jump(key)
    }
  })
  window.addEventListener('resize', () => { if (dialog.open) { jump(active); update() } })
})()
