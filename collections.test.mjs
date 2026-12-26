import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { collectionFor, collections } from './collections.mjs'

const routes = {
  footwear: 'footwear-cmf',
  textiles: 'textiles-surface-design',
  product: 'product-industrial-design',
}

test('navigation, refresh and shared collection destinations agree', () => {
  const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
  const links = Array.from(page.matchAll(/href="#([a-z]+)"/g), m => m[1])
  assert.deepEqual(links, Object.keys(routes))
  assert.deepEqual(links, collections.map(c => c.id))
  for (const id of links) {
    const url = new URL('https://example.org/demo/#' + id)
    const chosen = collectionFor(url.hash)
    assert.equal(chosen.id, id)
    assert.equal(chosen.url, 'https://ameliamcgoverndesign.com/work/' + routes[id])
    assert.equal(collectionFor(new URL(url.href).hash), chosen)
  }
})

test('empty, malformed and off-site inputs default to footwear', () => {
  for (const hash of ['', '#', '#product/', '#%66ootwear', '#https://example.org/', '#constructor']) {
    assert.equal(collectionFor(hash).id, 'footwear')
  }
})

test('each collection has a distinct two-line mobile treatment and introduction', () => {
  for (const c of collections) {
    assert.equal(c.title.length, 2)
    assert.ok(c.title.every(line => line.trim().length > 0))
  }
  assert.equal(new Set(collections.map(c => c.story)).size, collections.length)
  assert.equal(new Set(collections.map(c => c.title.join(''))).size, collections.length)
})
