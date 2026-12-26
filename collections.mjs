const site = 'https://ameliamcgoverndesign.com/'
const work = site + 'work/'

export const collections = [
  {
    id: 'footwear',
    name: 'Footwear & CMF',
    url: work + 'footwear-cmf',
    story: 'From a trail shoe for NOBULL to the palette behind a new colorway.',
    projects: [
      {
        name: 'NOBULL Journey Gravel',
        href: work + 'journey-gravel',
        alt: 'A navy trail shoe with lime accents and a lugged sole.',
        image: work + 'journey-gravel/trail-runner/shoe-motion-bounce-poster.jpg',
        film: work + 'journey-gravel/trail-runner/shoe-motion-bounce.mp4',
      },
      {
        name: 'Color Stories',
        href: work + 'color-stories',
        alt: 'A collage of forest greens and bright yellows beside Amelia’s color swatches.',
        image: work + 'color-stories/color-stories/cover.jpg',
      }
    ]
  },
  {
    id: 'textiles',
    name: 'Textiles & Surface Design',
    url: work + 'textiles-surface-design',
    story: 'Botanical prints on fabric, hand-blocked patterns on tile.',
    projects: [
      {
        name: 'Fall 2027 — Textile & Pattern Collection',
        href: work + 'repeat-patterns/first-fall',
        alt: 'Layered cushions with yellow and sage botanical prints.',
        image: work + 'repeat-patterns/first-fall/pillows.jpg',
        film: site + 'video/textiles-category-hover.mp4',
      },
      {
        name: 'Hand-Block Print',
        href: work + 'repeat-patterns/hand-blocking',
        alt: 'A repeating block print covers the wall around an arched bathroom mirror.',
        image: work + 'repeat-patterns/hand-blocking/bath-straight.jpg',
      }
    ]
  },
  {
    id: 'product',
    name: 'Product & Industrial Design',
    url: work + 'product-industrial-design',
    story: 'An interlocking wooden toy and a stool made from food waste.',
    projects: [
      {
        name: 'GUY Modular Toy Design',
        href: work + 'material-explorations/modular-toy-design',
        alt: 'The interlocking wooden pieces of GUY assembled upright.',
        image: work + 'material-explorations/modular-toy-design/concept.webp',
      },
      {
        name: 'CrumbCrete',
        href: work + 'material-explorations/crumbcrete',
        alt: 'The textured surface of a stool made with reclaimed materials.',
        image: work + 'material-explorations/crumbcrete/stool.jpg',
        film: work + 'material-explorations/crumbcrete/sourdough-hover.mp4',
      }
    ]
  },
]

// A fragment only selects a known collection. It never supplies a destination.
export function collectionFor(hash) {
  return collections.find(({ id }) => '#' + id === hash) ?? collections[0]
}
