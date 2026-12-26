const root = 'https://ameliamcgoverndesign.com/work/'

export const collections = [
  {
    id: 'footwear',
    name: 'Footwear & CMF',
    title: ['Foot', 'wear'],
    url: root + 'footwear-cmf',
    story: 'Send a footwear studio straight to Amelia’s gravel shoe, from the first sketches to the 3D-printed prototype.',
  },
  {
    id: 'textiles',
    name: 'Textiles & Surface Design',
    title: ['Print', ' lab'],
    url: root + 'textiles-surface-design',
    story: 'Give a textile studio the print collection first. A hand-carved block becomes a repeating pattern on fabric, tile and wallpaper.',
  },
  {
    id: 'product',
    name: 'Product & Industrial Design',
    title: ['Toy', ' box'],
    url: root + 'product-industrial-design',
    story: 'Start a product team with the modular wooden toy. Then show how Amelia and a collaborator turned sourdough, sawdust and coffee grounds into a stool.',
  },
]

// Only these three destinations are valid. A pasted fragment is never a URL.
export function collectionFor(hash) {
  return collections.find(({ id }) => '#' + id === hash) ?? collections[0]
}
