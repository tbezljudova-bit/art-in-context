import type { Artwork } from '../types/artwork'

function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL
  return `${base}${path.replace(/^\/+/, '')}`
}

/** Four additional curated public-domain works for the 10-piece strip. */
export const extraArtworks: Artwork[] = [
  {
    id: 'night-watch',
    title: 'The Night Watch',
    artist: 'Rembrandt van Rijn',
    artistLifespan: '1606–1669',
    creationLabel: '1642',
    creationYear: 1642,
    creationYearStart: 1640,
    creationYearEnd: 1642,
    medium: 'Oil on canvas',
    dimensions: '379.5 × 453.5 cm (trimmed; originally larger)',
    aspectRatio: 1280 / 1041,
    museum: 'Rijksmuseum',
    location: 'Amsterdam',
    imageSrc: publicAsset('artworks/night-watch.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Rijksmuseum',
    studioProcess: {
      durationLabel: 'About 2–3 years of commission work',
      durationNote:
        'Commissioned for the Kloveniersdoelen; exact sitting schedules are incomplete, but the canvas was completed for unveiling in 1642.',
      summary:
        'A monumental civic-guard group portrait staged as action: Captain Frans Banninck Cocq and Lieutenant Willem van Ruytenburch step forward while musketeers load, drum, and muster.',
      details: [
        'Rembrandt broke from stiff row portraits by arranging figures in layered motion and spotlight chiaroscuro.',
        'The girl with the chicken is a company emblem rather than a literal child of the watch.',
        'Later trims removed outer strips when the canvas was moved in 1715—today’s rectangle is not the original full field.',
      ],
      focus: { x: 48, y: 48, scale: 1.4 },
    },
    events: [
      {
        id: 'nw-commission',
        title: 'Kloveniersdoelen commission',
        shortLabel: 'Militia commission',
        dateLabel: 'c. 1639–1642',
        year: 1640,
        ring: 'artist',
        linkType: 'Direct link',
        focus: { x: 48, y: 45, scale: 1.55 },
        featured: true,
        whyItMatters:
          'The painting exists because Amsterdam’s arquebusiers paid for a hall portrait—Rembrandt’s brief was civic prestige, which he reinvented as drama.',
        context:
          'Officers of the Kloveniers guild ordered a group portrait for their new headquarters banquet hall.',
        sources: [
          {
            label: 'Rijksmuseum — The Night Watch',
            url: 'https://www.rijksmuseum.nl/en/collection/SK-C-5',
          },
        ],
      },
      {
        id: 'nw-chiaroscuro',
        title: 'Spotlight chiaroscuro staging',
        shortLabel: 'Spotlight staging',
        dateLabel: '1642',
        year: 1642,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 48, y: 42, scale: 1.9 },
        whyItMatters:
          'The luminous captain–lieutenant pair and the golden girl are Rembrandt’s theatrical lighting—the “night” mood is invented spotlight, not literal midnight.',
        context:
          'Strong directional light carves hierarchy from a crowded company, a signature Rembrandt solution for group portrait energy.',
        sources: [
          {
            label: 'Rijksmuseum collection entry',
            url: 'https://www.rijksmuseum.nl/en/collection/SK-C-5',
          },
        ],
      },
      {
        id: 'nw-cocq',
        title: 'Captain Frans Banninck Cocq',
        shortLabel: 'Captain Cocq',
        dateLabel: '1642',
        year: 1642,
        ring: 'artist',
        linkType: 'Direct link',
        focus: { x: 42, y: 48, scale: 2.1 },
        whyItMatters:
          'Cocq’s gesture and red sash organize the whole march—without this commissioned sitter, the painting’s narrative axis disappears.',
        context:
          'Cocq was a wealthy Amsterdam burgher and company captain; his family album later named the scene.',
        sources: [
          {
            label: 'Rijksmuseum — Night Watch story',
            url: 'https://www.rijksmuseum.nl/en/stories/operation-night-watch',
          },
        ],
      },
      {
        id: 'nw-dutch-revolt',
        title: 'Dutch Republic after the Revolt',
        shortLabel: 'Dutch Republic',
        dateLabel: 'Early–mid 17th c.',
        year: 1640,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Civic militias were symbols of urban self-rule won through the Dutch Revolt—the watch’s pride is political identity as much as pageantry.',
        context:
          'Though often ceremonial by Rembrandt’s day, the schutterijen still embodied Amsterdam’s republican civic culture.',
        caveat:
          'The canvas does not depict a battle; political meaning is institutional, not battlefield reportage.',
        sources: [
          {
            label: 'Britannica — Dutch Republic',
            url: 'https://www.britannica.com/place/Dutch-Republic',
          },
        ],
      },
      {
        id: 'nw-eighty-years',
        title: 'Eighty Years’ War context',
        shortLabel: 'Eighty Years’ War',
        dateLabel: '1568–1648',
        year: 1641,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 55, y: 40, scale: 1.45 },
        whyItMatters:
          'Painted near the war’s endgame, the muster image echoes a culture still defined by armed civic readiness even in peacetime display.',
        context:
          'Negotiations toward the Peace of Münster (1648) were underway; militia identity remained culturally potent.',
        sources: [
          {
            label: 'Britannica — Eighty Years’ War',
            url: 'https://www.britannica.com/event/Eighty-Years-War',
          },
        ],
      },
      {
        id: 'nw-amsterdam',
        title: 'Amsterdam’s Golden Age boom',
        shortLabel: 'Amsterdam boom',
        dateLabel: '1630s–1650s',
        year: 1642,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'Trade wealth funded lavish guild halls and portrait commissions—The Night Watch is a luxury civic object of a booming port metropolis.',
        context:
          'VOC trade and banking made Amsterdam Europe’s commercial hub; art patronage followed capital.',
        sources: [
          {
            label: 'Rijksmuseum — Amsterdam stories',
            url: 'https://www.rijksmuseum.nl/en',
          },
        ],
      },
      {
        id: 'nw-trim',
        title: '1715 move and canvas trimming',
        shortLabel: 'Canvas trimmed',
        dateLabel: '1715',
        year: 1715,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 50, y: 50, scale: 1.25 },
        whyItMatters:
          'Strips cut for the Town Hall doorway permanently changed the composition—today’s framing is historically incomplete.',
        context:
          'When relocated, the painting was reduced on multiple sides; Operation Night Watch reconstructs the losses.',
        caveat:
          'The trim postdates Rembrandt; it affects how we see the work, not how he painted it.',
        sources: [
          {
            label: 'Rijksmuseum — Operation Night Watch',
            url: 'https://www.rijksmuseum.nl/en/stories/operation-night-watch',
          },
        ],
      },
      {
        id: 'nw-muskets',
        title: 'Musket drill narrative',
        shortLabel: 'Musket drill',
        dateLabel: '1642',
        year: 1642,
        ring: 'world',
        linkType: 'Direct link',
        focus: { x: 28, y: 48, scale: 2.0 },
        whyItMatters:
          'Figures loading and firing illustrate contemporary arms manuals—Rembrandt turns technical drill into storytelling.',
        context:
          'Jacob de Gheyn’s earlier musket drill prints were widely known visual templates for such actions.',
        sources: [
          {
            label: 'Rijksmuseum collection entry',
            url: 'https://www.rijksmuseum.nl/en/collection/SK-C-5',
          },
        ],
      },
    ],
  },
  {
    id: 'wanderer',
    title: 'Wanderer above the Sea of Fog',
    artist: 'Caspar David Friedrich',
    artistLifespan: '1774–1840',
    creationLabel: 'c. 1818',
    creationYear: 1818,
    creationYearStart: 1817,
    creationYearEnd: 1818,
    medium: 'Oil on canvas',
    dimensions: '94.8 × 74.8 cm',
    aspectRatio: 960 / 1229,
    museum: 'Hamburger Kunsthalle',
    location: 'Hamburg',
    imageSrc: publicAsset('artworks/wanderer.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Hamburger Kunsthalle',
    studioProcess: {
      durationLabel: 'Unknown; likely weeks to months',
      durationNote:
        'No studio diary survives for this canvas. Dating rests on style and later inventories; duration is estimated from Friedrich’s careful method.',
      summary:
        'A Rückenfigur stands on a rocky outcrop overlooking fog-filled sandstone peaks—composed from sketched motifs of Saxon Switzerland rather than one plein-air summit.',
      details: [
        'Friedrich assembled landscape fragments from drawings into an invented sublime vista.',
        'The figure’s frock coat and cane mark a modern wanderer, not a biblical staff-bearer.',
        'Fog veils distance so mountains read as islands in a pale sea.',
      ],
      focus: { x: 50, y: 42, scale: 1.45 },
    },
    events: [
      {
        id: 'wa-rückenfigur',
        title: 'Rückenfigur as Romantic device',
        shortLabel: 'Rückenfigur device',
        dateLabel: '1810s',
        year: 1818,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 50, y: 38, scale: 2.1 },
        featured: true,
        whyItMatters:
          'Seeing the wanderer from behind pulls us into his gaze—Friedrich’s signature way of making landscape an inner experience.',
        context:
          'The back-turned figure recurs across Friedrich’s work as a stand-in for the contemplative viewer.',
        sources: [
          {
            label: 'Hamburger Kunsthalle',
            url: 'https://www.hamburger-kunsthalle.de/en',
          },
        ],
      },
      {
        id: 'wa-sketches',
        title: 'Sketches from Saxon Switzerland',
        shortLabel: 'Elbe sketches',
        dateLabel: 'c. 1810s',
        year: 1817,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 55, y: 55, scale: 1.7 },
        whyItMatters:
          'The “sea of fog” is a studio synthesis of Elbe Sandstone motifs—honest process means composite nature, not a single snapshot summit.',
        context:
          'Friedrich hiked and drew rock forms he later recomposed into monumental oils.',
        sources: [
          {
            label: 'Met — Caspar David Friedrich',
            url: 'https://www.metmuseum.org/toah/hd/kuhn/hd_kuhn.htm',
          },
        ],
      },
      {
        id: 'wa-sublime',
        title: 'Aesthetics of the sublime',
        shortLabel: 'The sublime',
        dateLabel: 'Late 18th–early 19th c.',
        year: 1815,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 30, scale: 1.6 },
        whyItMatters:
          'Fog, abyss, and solitary scale stage Edmund Burke–era sublime feelings—awe mixed with unease—without citing philosophy on the canvas.',
        context:
          'Romantic writers and painters across Europe prized landscapes that overwhelm the self.',
        sources: [
          {
            label: 'Britannica — sublime',
            url: 'https://www.britannica.com/art/sublime',
          },
        ],
      },
      {
        id: 'wa-napoleon',
        title: 'Aftermath of Napoleonic wars',
        shortLabel: 'Post-Napoleon',
        dateLabel: '1815–1820',
        year: 1817,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'German Romantic landscape often carried quiet national longing after occupation and restoration—Friedrich’s solitude resonates with that cultural mood.',
        context:
          'The Congress of Vienna redrew Central Europe; cultural nationalism grew in German-speaking lands.',
        caveat:
          'The painting is not a battle allegory; political reading is contextual, not inscribed.',
        sources: [
          {
            label: 'Britannica — Congress of Vienna',
            url: 'https://www.britannica.com/event/Congress-of-Vienna',
          },
        ],
      },
      {
        id: 'wa-restoration',
        title: 'Restoration-era censorship climate',
        shortLabel: 'Restoration era',
        dateLabel: '1815–1830s',
        year: 1819,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'In a period of political constriction, inward landscape became a safer vessel for longing than overt protest art.',
        context:
          'Carlsbad Decrees (1819) tightened controls on universities and the press in the German Confederation.',
        sources: [
          {
            label: 'Britannica — Carlsbad Decrees',
            url: 'https://www.britannica.com/topic/Carlsbad-Decrees',
          },
        ],
      },
      {
        id: 'wa-protestant',
        title: 'Protestant spirituality & nature',
        shortLabel: 'Sacred nature',
        dateLabel: 'Early 19th c.',
        year: 1818,
        ring: 'world',
        linkType: 'Studio context',
        focus: { x: 48, y: 22, scale: 1.8 },
        whyItMatters:
          'Friedrich treated landscape as a site of spiritual encounter—fog and precipice stand in for transcendence without church architecture.',
        context:
          'His letters and related works show a Lutheran-inflected meditation on nature as revelation.',
        sources: [
          {
            label: 'Met Heilbrunn — Friedrich',
            url: 'https://www.metmuseum.org/toah/hd/kuhn/hd_kuhn.htm',
          },
        ],
      },
      {
        id: 'wa-romanticism',
        title: 'German Romantic painting circle',
        shortLabel: 'German Romanticism',
        dateLabel: '1800–1830',
        year: 1818,
        ring: 'world',
        linkType: 'Studio context',
        focus: { x: 50, y: 50, scale: 1.4 },
        whyItMatters:
          'The wanderer crystallizes a generation’s preference for mood, ruin, and solitude over neoclassical clarity.',
        context:
          'Alongside Runge and others, Friedrich shaped a distinctly northern Romantic visual language.',
        sources: [
          {
            label: 'Met — Romanticism',
            url: 'https://www.metmuseum.org/toah/hd/roma/hd_roma.htm',
          },
        ],
      },
      {
        id: 'wa-identity',
        title: 'Unknown sitter debates',
        shortLabel: 'Unknown sitter',
        dateLabel: 'Modern scholarship',
        year: 1818,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 50, y: 36, scale: 2.2 },
        whyItMatters:
          'Whether self-portrait, patron, or type, anonymity keeps the figure universal—the painting’s power is identification, not biography.',
        context:
          'Scholars have proposed various models; consensus treats the wanderer primarily as a compositional device.',
        caveat:
          'Identity claims remain speculative.',
        sources: [
          {
            label: 'Hamburger Kunsthalle',
            url: 'https://www.hamburger-kunsthalle.de/en',
          },
        ],
      },
    ],
  },
  {
    id: 'birth-of-venus',
    title: 'The Birth of Venus',
    artist: 'Sandro Botticelli',
    artistLifespan: 'c. 1445–1510',
    creationLabel: 'c. 1484–1486',
    creationYear: 1485,
    creationYearStart: 1484,
    creationYearEnd: 1486,
    medium: 'Tempera on canvas',
    dimensions: '172.5 × 278.5 cm',
    aspectRatio: 1280 / 804,
    museum: 'Uffizi Gallery',
    location: 'Florence',
    imageSrc: publicAsset('artworks/birth-of-venus.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Uffizi / Google Art Project',
    studioProcess: {
      durationLabel: 'Likely many months (tempera campaign)',
      durationNote:
        'No contract dates survive for this canvas. Tempera on linen at this scale implies an extended workshop campaign rather than a few sittings.',
      summary:
        'Venus arrives on a shell blown by Zephyrus toward the shore, where a Hora offers a mantle—a Medici-era mythological pageant in linear grace.',
      details: [
        'Botticelli’s clear contours and pale flesh mark Early Renaissance lyricism more than High Renaissance volume.',
        'Roses scatter in the wind; orange trees mark the Tuscan shore of myth.',
        'Almost certainly made for a Medici-related domestic setting rather than a church altar.',
      ],
      focus: { x: 50, y: 48, scale: 1.4 },
    },
    events: [
      {
        id: 'bv-medici',
        title: 'Medici cultural patronage',
        shortLabel: 'Medici patronage',
        dateLabel: '1480s Florence',
        year: 1485,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.35 },
        featured: true,
        whyItMatters:
          'Mythological nudes of this ambition needed elite protection—Medici Florence made pagan beauty a courtly language.',
        context:
          'Lorenzo de’ Medici’s circle cultivated Neoplatonic poetry and classical revival in the arts.',
        sources: [
          {
            label: 'Uffizi — Birth of Venus',
            url: 'https://www.uffizi.it/en/artworks/birth-of-venus',
          },
        ],
      },
      {
        id: 'bv-neoplatonism',
        title: 'Neoplatonic Venus debates',
        shortLabel: 'Neoplatonic Venus',
        dateLabel: 'Late 15th c.',
        year: 1485,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 42, scale: 1.85 },
        whyItMatters:
          'Humanist readings cast Venus as divine love made visible—the painting’s serenity fits that intellectual fashion even if Botticelli left no treatise.',
        context:
          'Ficino and Medici intellectuals mapped classical gods onto Christianized philosophical allegories.',
        caveat:
          'Exact Neoplatonic programs for this canvas remain interpretive.',
        sources: [
          {
            label: 'Uffizi artwork page',
            url: 'https://www.uffizi.it/en/artworks/birth-of-venus',
          },
        ],
      },
      {
        id: 'bv-zephyrus',
        title: 'Zephyrus and Aura winds',
        shortLabel: 'Zephyrus winds',
        dateLabel: 'c. 1485',
        year: 1485,
        ring: 'artist',
        linkType: 'Direct link',
        focus: { x: 18, y: 40, scale: 2.0 },
        whyItMatters:
          'The interlocking wind pair physically delivers Venus to shore—motion and narrative enter through their breath and embrace.',
        context:
          'Classical wind gods were revived from ancient texts and sarcophagus motifs circulating among humanists.',
        sources: [
          {
            label: 'Uffizi — Birth of Venus',
            url: 'https://www.uffizi.it/en/artworks/birth-of-venus',
          },
        ],
      },
      {
        id: 'bv-hora',
        title: 'Hora with the mantle',
        shortLabel: 'Hora’s mantle',
        dateLabel: 'c. 1485',
        year: 1485,
        ring: 'artist',
        linkType: 'Direct link',
        focus: { x: 82, y: 48, scale: 1.95 },
        whyItMatters:
          'The flowered cloak about to wrap Venus completes the arrival ritual—civilizing the nude goddess into the world of seasons and dress.',
        context:
          'Usually read as one of the Horae (spring), she stands on a floral shore beneath orange trees.',
        sources: [
          {
            label: 'Uffizi artwork page',
            url: 'https://www.uffizi.it/en/artworks/birth-of-venus',
          },
        ],
      },
      {
        id: 'bv-poliziano',
        title: 'Poliziano’s poetic imagery',
        shortLabel: 'Poliziano’s verse',
        dateLabel: '1470s–1480s',
        year: 1480,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 55, scale: 1.5 },
        whyItMatters:
          'Stanzas describing Venus blown to shore closely parallel the composition—poetry and painting shared Medici myth stock.',
        context:
          'Angelo Poliziano’s Stanze offered vivid classical tableaux for court culture.',
        caveat:
          'Direct illustration of a single stanza is plausible but not proven by a signed program.',
        sources: [
          {
            label: 'Uffizi — Birth of Venus',
            url: 'https://www.uffizi.it/en/artworks/birth-of-venus',
          },
        ],
      },
      {
        id: 'bv-canvas',
        title: 'Tempera on canvas choice',
        shortLabel: 'Tempera on canvas',
        dateLabel: '1480s',
        year: 1485,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Large tempera on linen was still relatively uncommon versus panel—material choice shapes the painting’s matte, tapestry-like surface.',
        context:
          'Botticelli’s workshop techniques favored linear design suited to tempera’s quick-drying film.',
        sources: [
          {
            label: 'Uffizi artwork page',
            url: 'https://www.uffizi.it/en/artworks/birth-of-venus',
          },
        ],
      },
      {
        id: 'bv-florence',
        title: 'Florentine Republic politics',
        shortLabel: 'Florentine Republic',
        dateLabel: '1480s',
        year: 1485,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'Behind republican forms, Medici influence steered taste—this Venus belongs to private magnificence more than communal civic art.',
        context:
          'Florence remained formally republican while Medici power structured patronage networks.',
        sources: [
          {
            label: 'Britannica — Florence history',
            url: 'https://www.britannica.com/place/Florence',
          },
        ],
      },
      {
        id: 'bv-savonarola',
        title: 'Savonarola’s later moral climate',
        shortLabel: 'Savonarola era',
        dateLabel: '1490s',
        year: 1495,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'Within a decade, Florence’s moral politics darkened under Savonarola—later viewers sometimes read Botticelli’s mythologies against that coming reaction.',
        context:
          'The Dominican preacher denounced worldly luxury; debates continue about Botticelli’s late religious turn.',
        caveat:
          'The Birth of Venus predates Savonarola’s peak; influence on its making is nil, on its afterlife interpretive.',
        sources: [
          {
            label: 'Britannica — Savonarola',
            url: 'https://www.britannica.com/biography/Girolamo-Savonarola',
          },
        ],
      },
    ],
  },
  {
    id: 'the-scream',
    title: 'The Scream',
    artist: 'Edvard Munch',
    artistLifespan: '1863–1944',
    creationLabel: '1893',
    creationYear: 1893,
    creationYearStart: 1893,
    creationYearEnd: 1893,
    medium: 'Oil, tempera, and pastel on cardboard',
    dimensions: '91 × 73 cm',
    aspectRatio: 960 / 1191,
    museum: 'National Museum of Norway',
    location: 'Oslo',
    imageSrc: publicAsset('artworks/the-scream.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / National Museum, Oslo',
    studioProcess: {
      durationLabel: 'Part of a multi-year motif (1890s)',
      durationNote:
        'Munch revisited the scream motif across media. This 1893 cardboard version belongs to a concentrated campaign rather than a single afternoon.',
      summary:
        'A wavering figure on a fjord bridge clutches its head beneath a blood-red sky—an emblem of modern anxiety drawn from a remembered evening walk.',
      details: [
        'Munch described feeling a “scream of nature” while walking at sunset near Kristiania (Oslo).',
        'Two distant companions continue along the rail, underscoring isolation.',
        'Undulating lines bind sky, water, and body into one vibration.',
      ],
      focus: { x: 50, y: 48, scale: 1.45 },
    },
    events: [
      {
        id: 'sc-diary',
        title: 'Munch’s scream of nature note',
        shortLabel: 'Nature’s scream',
        dateLabel: '1892–1893 recollection',
        year: 1892.5,
        ring: 'artist',
        linkType: 'Direct link',
        focus: { x: 55, y: 25, scale: 1.9 },
        featured: true,
        whyItMatters:
          'Munch’s own words about a sunset that “screamed” explain the red sky as psychic weather, not meteorology alone.',
        context:
          'In diary/literary notes he located the experience on a road overlooking the Oslofjord.',
        sources: [
          {
            label: 'National Museum — The Scream',
            url: 'https://www.nasjonalmuseet.no/en/collection/object/NG.M.00939',
          },
        ],
      },
      {
        id: 'sc-bridge',
        title: 'Ekeberg hill road & bridge rail',
        shortLabel: 'Ekeberg road',
        dateLabel: '1890s Kristiania',
        year: 1893,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 30, y: 55, scale: 1.85 },
        whyItMatters:
          'The plunging diagonal rail places us on that remembered path—space itself becomes unstable under emotion.',
        context:
          'The site near Ekeberg was associated with the city’s edge, fjord views, and a slaughterhouse’s smells in local memory lore.',
        sources: [
          {
            label: 'National Museum object page',
            url: 'https://www.nasjonalmuseet.no/en/collection/object/NG.M.00939',
          },
        ],
      },
      {
        id: 'sc-frieze',
        title: 'Frieze of Life project',
        shortLabel: 'Frieze of Life',
        dateLabel: '1890s',
        year: 1893,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 50, y: 48, scale: 1.5 },
        whyItMatters:
          'The Scream belongs to Munch’s cycle on love, anxiety, and death—reading it alone misses its serial emotional architecture.',
        context:
          'He exhibited related motifs as a frieze exploring modern psychological states.',
        sources: [
          {
            label: 'Munch Museum — Frieze of Life',
            url: 'https://www.munchmuseet.no/en/',
          },
        ],
      },
      {
        id: 'sc-berlin',
        title: 'Berlin exhibition scandal (1892)',
        shortLabel: 'Berlin scandal',
        dateLabel: '1892',
        year: 1892,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'The closed Berlin show made Munch notorious and sharpened his commitment to raw expression just before The Scream crystallized.',
        context:
          'An Association of Berlin Artists exhibition of Munch was shut after protests against his unfinished look.',
        sources: [
          {
            label: 'MoMA — Munch overview',
            url: 'https://www.moma.org/artists/4168',
          },
        ],
      },
      {
        id: 'sc-angst',
        title: 'Fin-de-siècle anxiety culture',
        shortLabel: 'Fin-de-siècle angst',
        dateLabel: '1890s',
        year: 1893,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 58, y: 40, scale: 1.7 },
        whyItMatters:
          'European literature and philosophy were saturated with nerves, degeneration fears, and urban shock—The Scream became their portable icon.',
        context:
          'Writers from Kierkegaard to contemporary decadent poets framed modern selfhood as crisis.',
        sources: [
          {
            label: 'Britannica — Symbolism',
            url: 'https://www.britannica.com/art/Symbolism-literary-and-artistic-movement',
          },
        ],
      },
      {
        id: 'sc-norway',
        title: 'Kristiania’s modernizing society',
        shortLabel: 'Kristiania modern',
        dateLabel: '1890s',
        year: 1893,
        ring: 'politics',
        linkType: 'Historical backdrop',
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'Norway’s capital was negotiating modernity and national identity; Munch’s radical style collided with provincial expectation.',
        context:
          'Industrial growth and cultural debate marked late-union Norway before full independence in 1905.',
        caveat:
          'The painting is not a political manifesto; social tension is background climate.',
        sources: [
          {
            label: 'Britannica — Norway history',
            url: 'https://www.britannica.com/place/Norway/History',
          },
        ],
      },
      {
        id: 'sc-versions',
        title: 'Multiple Scream versions',
        shortLabel: 'Multiple versions',
        dateLabel: '1893–1910',
        year: 1895,
        ring: 'artist',
        linkType: 'Studio context',
        focus: { x: 52, y: 42, scale: 1.6 },
        whyItMatters:
          'Pastel, tempera, oil, and lithograph variants show obsession with the motif—this cardboard picture is one node in a deliberate series.',
        context:
          'Several versions survive in Oslo and elsewhere; composition stays stable while medium shifts.',
        sources: [
          {
            label: 'National Museum object page',
            url: 'https://www.nasjonalmuseet.no/en/collection/object/NG.M.00939',
          },
        ],
      },
      {
        id: 'sc-expressionism',
        title: 'Path toward Expressionism',
        shortLabel: 'Toward Expressionism',
        dateLabel: '1890s–1900s',
        year: 1893,
        ring: 'world',
        linkType: 'Historical backdrop',
        focus: { x: 60, y: 55, scale: 1.75 },
        whyItMatters:
          'Distortion as emotional truth here prefigures Expressionist strategies—the painting’s afterlife shaped twentieth-century modernism.',
        context:
          'German and Central European artists later claimed Munch as a forerunner of expressive distortion.',
        sources: [
          {
            label: 'MoMA — Expressionism',
            url: 'https://www.moma.org/collection/terms/expressionism',
          },
        ],
      },
    ],
  },
]
