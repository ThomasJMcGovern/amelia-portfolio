import { collectionFor } from './collections.mjs'

const select = selector => document.querySelector(selector)
const pair = select('.pair')
const copy = select('#copy')
const manual = select('#manual')
const status = select('#status')
const layouts = select('#layouts')
let generation = 0

function projectCard(project) {
  const card = document.createElement('div')
  card.className = 'work'
  const link = document.createElement('a')
  link.href = project.href
  const image = document.createElement('img')
  image.src = project.image
  image.alt = project.alt
  const art = document.createElement('div')
  art.className = 'art'
  art.append(image)
  const title = document.createElement('span')
  title.textContent = project.name
  link.append(art, title)
  card.append(link)
  if (!project.film) return card

  // Load the film only after a deliberate play request.
  const control = document.createElement('button')
  control.type = 'button'
  control.id = 'motion'
  const film = document.createElement('video')
  film.muted = film.loop = film.playsInline = true
  film.setAttribute('aria-hidden', 'true')
  film.preload = 'none'
  function label(playing) {
    control.dataset.playing = String(playing)
    control.textContent = playing ? 'Pause motion' : 'Play motion'
    control.setAttribute('aria-label', control.textContent + ' for ' + project.name)
  }
  label(false)
  film.onplaying = () => {
    film.classList.add('show')
    label(true)
  }
  film.onpause = () => label(false)
  control.onclick = async () => {
    if (!film.paused) return film.pause()
    if (!film.src) film.src = project.film
    try {
      await film.play()
    } catch {
      if (!card.isConnected) return
      film.classList.remove('show')
      control.textContent = 'Retry motion'
      control.setAttribute('aria-label', 'Retry motion for ' + project.name)
      film.removeAttribute('src')
      film.load()
    }
  }
  art.append(film)
  card.append(control)
  return card
}

function showCaptures() {
  if (!layouts.open) return
  const { id, name } = collectionFor(location.hash)
  select('.screens').replaceChildren(...['', '-phone'].map(suffix => {
    const image = document.createElement('img')
    image.alt = name + (suffix ? ' project on mobile' : ' collection on desktop')
    image.src = 'https://teejmcgovern.com/studio/media/am-' + id + suffix + '.jpg'
    return image
  }))
}

function showCollection() {
  const active = collectionFor(location.hash)
  generation++
  for (const link of document.querySelectorAll('.collections a')) {
    link.setAttribute('aria-current', String(link.hash === '#' + active.id))
  }
  select('#name').textContent = active.name
  select('#story').textContent = active.story
  select('#open').href = active.url
  manual.value = active.url
  manual.hidden = true
  status.textContent = ''
  pair.querySelector('video')?.pause()
  pair.dataset.collection = active.id
  pair.replaceChildren(...active.projects.map(projectCard))
  showCaptures()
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

copy.hidden = false
layouts.addEventListener('toggle', showCaptures)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pair.querySelector('video')?.pause()
})
window.addEventListener('hashchange', showCollection)
showCollection()
