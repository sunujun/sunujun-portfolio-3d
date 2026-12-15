import { gsap } from 'gsap'
import Lenis from 'lenis'
import { clamp, poseAt, reading, step, stops } from './switchPose'
import type { createStudio } from './Studio'
type Studio = ReturnType<typeof createStudio>
const prefers = '(prefers-reduced-motion: reduce)'
export function runStory(root: HTMLElement) {
  const motion = matchMedia(prefers)
  const pin = root.querySelector<HTMLElement>('.pin')!
  const canvas = pin.querySelector('canvas')!
  const find = (sel: string) => pin.querySelector<HTMLElement>(sel)!
  const header = document.querySelector<HTMLElement>('.masthead')!
  const wash = find('.wash'),
    frost = find('.frost'),
    night = find('.midnight')
  const stage = find('.object'),
    ground = find('.ground'),
    ribbon = find('.ribbon')
  const hero = find('.hero-copy'),
    next = find('.scroll-prompt'),
    counter = find('[data-counter]')
  const articles = [...pin.querySelectorAll<HTMLElement>('.beat')]
  const ticks = [...pin.querySelectorAll<HTMLButtonElement>('.tick')]
  const controller = new AbortController(),
    signal = controller.signal
  let smooth: Lenis | undefined, studio: Studio | undefined
  let width = 0,
    height = 0,
    range = 0,
    progress = 0,
    visible = false,
    activated = -1
  let tourRaf = 0,
    touring = false
  let dx = 0,
    dy = 0,
    mx = 0,
    my = 0,
    last = -10,
    raf = 0
  const actions: gsap.core.Timeline[] = []
  const ctx = gsap.context(() => {
    articles.forEach((el, i) => {
      const tl = gsap.timeline({ paused: true })
      const label = el.children[0],
        title = el.children[1],
        body = [...el.children].slice(2)
      const from =
        i === 0 ? { x: -65, rotation: -2 } : i === 1 ? { x: 68, rotation: 2 } : { y: 45, scale: 0.82 }
      tl.fromTo(label, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.46, ease: 'power2.out' }, 0)
        .fromTo(
          title,
          { ...from, opacity: 0 },
          { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.74, ease: 'power3.out' },
          0.055,
        )
        .fromTo(
          body,
          { opacity: 0, y: 17 },
          { opacity: 1, y: 0, duration: 0.53, stagger: 0.12, ease: 'power2.out' },
          0.21,
        )
        .to(el, { opacity: 1, duration: 0.001 }, 1)
      actions.push(tl)
    })
    if (!motion.matches && !window.location.hash && scrollY < 2) {
      gsap.from(hero.querySelectorAll('h1 span'), {
        opacity: 0,
        yPercent: 28,
        rotation: 2,
        transformOrigin: 'left bottom',
        stagger: 0.105,
        duration: 0.92,
        ease: 'power4.out',
      })
      gsap.from(hero.querySelectorAll('.kicker,p,.socials'), {
        opacity: 0,
        y: 14,
        delay: 0.18,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
      })
    }
  }, root)
  function refresh() {
    width = pin.clientWidth
    height = pin.clientHeight
    range = Math.max(1, root.offsetHeight - height)
    studio?.resize(width, height)
    last = -10
    paint()
  }
  function frame() {
    raf = 0
    if (!studio || !visible || document.hidden || stage.classList.contains('poster')) return
    dx += (mx - dx) * 0.12
    dy += (my - dy) * 0.12
    studio.draw(progress, dx, dy)
    if (Math.abs(mx - dx) + Math.abs(my - dy) > 0.0006) redraw()
  }
  function redraw() {
    if (!raf) raf = requestAnimationFrame(frame)
  }
  function paint() {
    const scroll = Math.max(0, window.scrollY)
    const p = (progress = motion.matches ? 0 : clamp(scroll / range))
    visible = scroll < range + height
    const paper = scroll > range + height * 0.04
    const dark = (p > 0.135 && p < 0.448) || p > 0.769
    const theme = paper ? 'paper' : dark ? 'inverse' : 'light'
    if (header.dataset.theme !== theme) header.dataset.theme = theme
    if (paper) header.classList.remove('closeup')
    if (!visible || p === last) return
    last = p
    const compact = width <= 760 && (height >= 500 || width < 520)
    const shot = poseAt(p)
    header.classList.toggle(
      'closeup',
      !paper && ((p > 0.089 && p < 0.178) || (p > 0.401 && p < 0.522) || (p > 0.724 && p < 0.845)),
    )
    pin.classList.toggle('closeup', header.classList.contains('closeup'))
    const phase = reading(p)
    const mounted = 1 - step(0.003, 0.115, p)
    const reveal = step(0.012, 0.195, p)
    const cool = step(0.38, 0.526, p)
    const shadow = step(0.7, 0.842, p)
    pin.classList.toggle('dark-shot', dark)
    wash.style.clipPath =
      'circle(' + (reveal * 100).toFixed(3) + '% at ' + (compact ? '50% 68%' : '73% 52%') + ')'
    wash.style.visibility = reveal > 0 ? 'visible' : 'hidden'
    frost.style.opacity = String(cool)
    night.style.opacity = String(shadow)
    hero.style.transform =
      'translate3d(0,' + (mounted - 1) * 13 + 'vh,0) scale(' + (1 + 0.04 * (1 - mounted)) + ')'
    hero.style.opacity = String(mounted)
    hero.inert = mounted < 0.65
    const a = step(0.143, 0.231, p) * (1 - step(0.35, 0.426, p))
    const b = step(0.485, 0.565, p) * (1 - step(0.68, 0.754, p))
    const c = step(0.797, 0.884, p)
    ;[a, b, c].forEach((v, i) => {
      const article = articles[i]
      article.style.visibility = v === 0 ? 'hidden' : 'visible'
      article.inert = v < 0.65
      if (actions[i].progress() !== v) actions[i].progress(v)
    })
    counter.textContent = String(Math.round(60 * step(0.818, 0.927, p)))
    ribbon.style.opacity = String(0.115 * step(0.096, 0.17, p) * (1 - step(0.735, 0.83, p)))
    ribbon.style.transform = 'translate3d(' + -p * 33 + '%,0,0)'
    const g = ground.style
    g.left = compact ? '50%' : shot.x * 100 + '%'
    g.opacity = String(
      (1 - 0.93 * shot.spread) * (1 - 0.88 * step(0.062, 0.127, p)) * (1 - step(0.735, 0.82, p)) +
        0.1 * step(0.84, 0.92, p),
    )
    g.transform = 'translate(-50%,-50%) scale(' + (1 - 0.3 * shot.spread + shot.press) + ')'
    if (activated !== phase) {
      activated = phase
      stage.dataset.frame = String(phase)
      ticks.forEach((n, i) => {
        if (phase === i) n.setAttribute('aria-current', 'step')
        else n.removeAttribute('aria-current')
      })
      next.querySelector('span')!.textContent = phase === 3 ? 'RÉSUMÉ' : 'SCROLL'
    }
    if (p > 0.07) {
      mx = 0
      my = 0
    }
    redraw()
  }
  function cancelTour() {
    if (!touring) return
    touring = false
    cancelAnimationFrame(tourRaf)
  }
  // The optional hands-free preview uses exactly the same scroll timeline.
  function tour() {
    if (
      motion.matches ||
      window.location.hash ||
      scrollY > 2 ||
      new URLSearchParams(location.search).get('play') !== '1'
    )
      return
    const start = performance.now()
    touring = true
    function move(now: number) {
      if (motion.matches || signal.aborted || !touring) return
      const s = (now - start) / 1000
      const p = 0.29 * step(1.3, 4.6, s) + 0.325 * step(5.7, 9.1, s) + 0.385 * step(10.25, 14.55, s)
      if (smooth) smooth.scrollTo(range * p, { immediate: true, force: true })
      if (s < 15) tourRaf = requestAnimationFrame(move)
      else touring = false
    }
    tourRaf = requestAnimationFrame(move)
  }
  function go(n: number) {
    cancelTour()
    const top = n === stops.length ? range + height - header.clientHeight : stops[n] * range
    if (smooth) smooth.scrollTo(top, { duration: 1.12, easing: (t) => 1 - (1 - t) ** 3 })
    else window.scrollTo({ top, behavior: 'instant' })
  }
  function tune() {
    smooth?.destroy()
    smooth = motion.matches
      ? undefined
      : new Lenis({ autoRaf: true, lerp: 0.108, smoothWheel: true, syncTouch: false, anchors: false })
    if (motion.matches) {
      mx = my = dx = dy = 0
    }
    refresh()
  }
  function onVisibility() {
    if (!document.hidden) {
      last = -5
      paint()
    }
  }
  const opts = { signal, passive: true }
  for (const event of ['wheel', 'pointerdown', 'touchstart', 'keydown', 'hashchange'])
    window.addEventListener(event, cancelTour, opts)
  window.addEventListener('scroll', paint, opts)
  window.addEventListener('resize', refresh, opts)
  window.addEventListener(
    'pointermove',
    (e) => {
      if (touring || !visible || e.pointerType !== 'mouse' || progress > 0.07 || motion.matches) return
      mx = (e.clientX / width - 0.5) * 0.26
      my = (0.5 - e.clientY / height) * 0.17
      redraw()
    },
    opts,
  )
  document.documentElement.addEventListener(
    'pointerleave',
    () => {
      mx = 0
      my = 0
      redraw()
    },
    opts,
  )
  document.addEventListener('visibilitychange', onVisibility, opts)
  motion.addEventListener('change', tune, opts)
  ticks.forEach((n, i) => n.addEventListener('click', () => go(i), { signal }))
  next.addEventListener('click', () => go(Math.min(reading(progress) + 1, stops.length)), { signal })
  // Always let the browser resolve hashes, the keyboard and the history stack.
  document.addEventListener(
    'click',
    (e) => {
      if (!(e.target as Element).closest('a[href^="#"]')) return
      smooth?.scrollTo(window.scrollY, { immediate: true, force: true })
      requestAnimationFrame(() => {
        last = -4
        paint()
      })
    },
    { signal, capture: true },
  )
  const sizeWatch = new ResizeObserver(refresh)
  sizeWatch.observe(pin)
  tune()
  const fallback = () => {
    stage.classList.remove('drawn')
    stage.classList.add('poster')
  }
  canvas.addEventListener('webglcontextlost', fallback, { signal })
  canvas.addEventListener(
    'webglcontextrestored',
    () => {
      last = -10
      paint()
      stage.classList.remove('poster')
      stage.classList.add('drawn')
    },
    { signal },
  )
  if (!motion.matches && 'WebGL2RenderingContext' in window)
    import('./Studio')
      .then(({ createStudio }) => {
        if (signal.aborted) return
        studio = createStudio(canvas)
        studio.resize(width, height)
        studio.draw(progress)
        stage.classList.add('drawn')
      })
      .catch(fallback)
      .finally(() => {
        if (!signal.aborted) tour()
      })
  else {
    fallback()
    tour()
  }
  return () => {
    cancelTour()
    controller.abort()
    sizeWatch.disconnect()
    cancelAnimationFrame(raf)
    smooth?.destroy()
    ctx.revert()
    studio?.dispose()
  }
}
