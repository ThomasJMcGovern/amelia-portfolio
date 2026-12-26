import { collectionFor } from './collections.mjs'

const select = selector => document.querySelector(selector)
const pair = select('.pair')
const copy = select('#copy')
const manual = select('#manual')
const status = select('#status')
const motion = select('#motion')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let generation = 0

function showCollection() {
  const active = collectionFor(location.hash)
  generation++
  for (const link of document.querySelectorAll('nav a')) {
    link.setAttribute('aria-current', String(link.hash === '#' + active.id))
  }
  select('#name').textContent = active.name
  select('#story').textContent = active.story
  select('#open').href = active.url
  manual.value = active.url
  manual.hidden = true
  status.textContent = ''
  pair.dataset.collection = active.id
  for (const frame of pair.children) {
    const word = document.createElement('div')
    word.className = 'lettering'
    for (const chunk of active.title) {
      const part = document.createElement('span')
      part.textContent = chunk
      word.append(part)
    }
    const artwork = document.createElement('div')
    artwork.className = 'drawing'
    frame.replaceChildren(word, artwork)
  }
}

copy.addEventListener('click', async () => {
  const request = ++generation
  const active = collectionFor(location.hash)
  try {
    await navigator.clipboard.writeText(active.url)
    if (request !== generation) return
    manual.hidden = true
    status.textContent = active.name + ' link copied.'
  } catch {
    if (request !== generation) return
    status.textContent = 'Select and copy the link below.'
    manual.hidden = false
    manual.focus()
    manual.select()
  }
})

function setPaused(paused) {
  pair.classList.toggle('paused', paused)
  motion.textContent = paused ? 'Play motion' : 'Pause motion'
}

setPaused(reduced.matches)
reduced.addEventListener('change', () => setPaused(reduced.matches))
motion.addEventListener('click', () => setPaused(!pair.classList.contains('paused')))
copy.hidden = motion.hidden = false
window.addEventListener('hashchange', showCollection)
showCollection()
