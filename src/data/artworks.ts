import type { Artwork } from '../types/artwork'
import { extraArtworks } from './extraArtworks'

/** Resolve public/ assets against Vite base (works on GitHub Pages subpath). */
function publicAsset(path: string): string {
  const base = import.meta.env.BASE_URL
  const normalized = path.replace(/^\/+/, '')
  return `${base}${normalized}`
}


/**
 * Pilot dataset for Art in Context.
 * Dates, durations, and causal language are hedged where scholarship is uncertain.
 * Add new works by appending an Artwork object with the same shape.
 */
const coreArtworks: Artwork[] = [
  {
    id: 'starry-night',
    title: 'The Starry Night',
    artist: 'Vincent van Gogh',
    artistLifespan: '1853–1890',
    creationLabel: 'June 1889',
    creationYear: 1889.46,
    creationYearStart: 1889.45,
    creationYearEnd: 1889.48,
    medium: 'Oil on canvas',
    dimensions: '73.7 × 92.1 cm (29 × 36¼ in)',
    aspectRatio: 1280 / 1022,
    museum: 'The Museum of Modern Art',
    location: 'New York',
    imageSrc: publicAsset('artworks/starry-night.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Google Art Project',
    studioProcess: {
      durationLabel: 'About 2 days (a mid-June weekend)',
      durationNote:
        'Scholarly estimate based on van Gogh’s letters and the painting’s wet-into-wet surface; exact studio hours are not documented.',
      summary:
        'Painted by day in the ground-floor studio at Saint-Paul-de-Mausole asylum in Saint-Rémy-de-Provence, drawing on the barred east-facing window view, sketches, and memory rather than a night plein-air session.',
            focus: { x: 50, y: 40, scale: 1.45 },
details: [
        'Van Gogh entered Saint-Paul-de-Mausole on 8 May 1889 and worked from a converted ground-floor room as studio.',
        'The swirling sky combines observation of the Rhône valley night with invented rhythms; the village is a composite.',
        'He described related night studies to Theo around mid-June 1889, including the cypress “as a splash of black” against the sky.',
      ],
    },
    events: [
      {
        id: 'sn-asylum',
        title: 'Admission to Saint-Paul-de-Mausole',
        shortLabel: 'Asylum admission',
        dateLabel: '8 May 1889',
        year: 1889.35,
        ring: 'artist',
        linkType: 'Studio context',
        angle: -42,
        featured: true,
                focus: { x: 48, y: 78, scale: 2.0 },
whyItMatters:
          'The asylum’s architecture and restricted view—especially the east window with iron bars—are the physical conditions that shaped Starry Night’s elevated village and night sky.',
        context:
          'After the crisis in Arles, van Gogh voluntarily entered the asylum at Saint-Rémy. He was allotted a bedroom and a ground-floor room for painting, working under medical supervision while still prolific.',
        sources: [
          {
            label: 'MoMA — The Starry Night',
            url: 'https://www.moma.org/collection/works/79802',
          },
          {
            label: 'Van Gogh Museum — Saint-Rémy period',
            url: 'https://www.vangoghmuseum.nl/en/art-and-stories/stories/more-than-100-years-ago',
          },
        ],
      },
      {
        id: 'sn-letter-theo',
        title: 'Letter to Theo on night and cypresses',
        shortLabel: 'Letter to Theo',
        dateLabel: 'c. 17–18 June 1889',
        year: 1889.46,
        ring: 'artist',
        linkType: 'Direct link',
        angle: 48,
                focus: { x: 55, y: 35, scale: 1.9 },
whyItMatters:
          'Van Gogh’s mid-June letter describes studying the night and a cypress “like a splash of black” on a starry field—language that closely matches the painting’s structure.',
        context:
          'Writing from Saint-Rémy, he told Theo he had a new study of a starry sky and discussed cypresses as a motif he wanted to treat like Egyptian obelisks—dark verticals against luminous space.',
        caveat:
          'Letter dating rests on the Van Gogh Letters project chronology; the canvas itself is not dated by the artist’s hand.',
        sources: [
          {
            label: 'Van Gogh Letters — letter 782',
            url: 'https://vangoghletters.org/vg/letters/let782/letter.html',
          },
        ],
      },
      {
        id: 'sn-barred-window',
        title: 'Barred east window as viewpoint',
        shortLabel: 'Barred east window',
        dateLabel: 'May–June 1889',
        year: 1889.4,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 168,
                focus: { x: 52, y: 72, scale: 2.1 },
whyItMatters:
          'The famous swirling sky was composed indoors by daylight from memory and sketches of the view outside his barred window—not painted outdoors under stars.',
        context:
          'His bedroom looked east over the walled wheat fields and the Alpilles. Bars and the enclosed garden limited mobility but focused his attention on sky, cypress, and distant settlement.',
        sources: [
          {
            label: 'MoMA collection entry',
            url: 'https://www.moma.org/collection/works/79802',
          },
        ],
      },
      {
        id: 'sn-wet-into-wet',
        title: 'Rapid wet-into-wet execution',
        shortLabel: 'Wet-into-wet paint',
        dateLabel: 'June 1889',
        year: 1889.46,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 218,
                focus: { x: 62, y: 28, scale: 2.2 },
whyItMatters:
          'The paint surface shows continuous, energetic strokes without long drying intervals—supporting the idea of a short, intense campaign rather than months of reworking.',
        context:
          'Technical study of Saint-Rémy canvases documents thick impasto and blended passages typical of van Gogh’s fast working method in 1889.',
        caveat:
          '“About two days” is a museum and scholarly estimate, not a logged studio diary.',
        sources: [
          {
            label: 'MoMA — The Starry Night',
            url: 'https://www.moma.org/collection/works/79802',
          },
        ],
      },
      {
        id: 'sn-boulanger',
        title: 'Boulanger crisis in the Third Republic',
        shortLabel: 'Boulanger crisis',
        dateLabel: '1887–1889',
        year: 1889.1,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: -78,
                focus: { x: 50, y: 50, scale: 1.35 },
whyItMatters:
          'France was politically tense while van Gogh painted in provincial isolation; the Republic’s fragility formed the national climate around his Saint-Rémy year, even if the canvas does not depict politics.',
        context:
          'General Georges Boulanger’s populist challenge peaked and collapsed in 1889, shaking confidence in parliamentary government just as Paris prepared the Exposition Universelle.',
        caveat:
          'No direct evidence that Boulanger’s fall shaped Starry Night’s imagery; the link is contemporary atmosphere, not causal.',
        sources: [
          {
            label: 'Encyclopaedia Britannica — Boulanger Affair',
            url: 'https://www.britannica.com/event/Boulanger-Crisis',
          },
        ],
      },
      {
        id: 'sn-exposition',
        title: 'Exposition Universelle & Eiffel Tower',
        shortLabel: "Paris World's Fair",
        dateLabel: 'May–October 1889',
        year: 1889.4,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: 78,
                focus: { x: 50, y: 50, scale: 1.3 },
whyItMatters:
          'While Paris celebrated industrial modernity with the new tower, van Gogh was painting a rural Provençal night—underscoring how far his subject stood from the capital’s spectacle.',
        context:
          'The 1889 world’s fair marked the French Revolution centennial. The Eiffel Tower opened to visitors in May, becoming an emblem of republican technology.',
        sources: [
          {
            label: 'Tour Eiffel — 1889 Exposition',
            url: 'https://www.toureiffel.paris/en/the-monument/history',
          },
        ],
      },
      {
        id: 'sn-astronomy',
        title: 'Popular astronomy & the night sky',
        shortLabel: 'Popular astronomy',
        dateLabel: '1880s',
        year: 1888,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: -138,
                focus: { x: 78, y: 18, scale: 2.3 },
whyItMatters:
          'Van Gogh’s letters show sustained curiosity about stars and planets; Starry Night participates in a wider late-19th-century fascination with the visible cosmos.',
        context:
          'Illustrated astronomy books and public observatories made celestial spectacle a shared cultural interest across Europe, including among artists who never painted as astronomers.',
        caveat:
          'Specific star charts for this canvas remain debated; spiral forms are expressive, not literal star maps.',
        sources: [
          {
            label: 'Van Gogh Museum — science and nature stories',
            url: 'https://www.vangoghmuseum.nl/en',
          },
        ],
      },
      {
        id: 'sn-japonisme',
        title: 'Japonisme still shaping European painting',
        shortLabel: 'Japonisme influence',
        dateLabel: '1880s',
        year: 1888.5,
        ring: 'world',
        linkType: 'Studio context',
        angle: 132,
        focus: { x: 18, y: 45, scale: 2.1 },
        whyItMatters:
          'Flattened color planes, bold contours, and daring cropping that van Gogh absorbed from Japanese prints remain audible in the painting’s graphic sky and cypress silhouette.',
        context:
          'Van Gogh collected and copied ukiyo-e in Paris and Arles. By 1889 the influence was internalized rather than quoted as pastiche.',
        sources: [
          {
            label: 'Van Gogh Museum — Japanese prints',
            url: 'https://www.vangoghmuseum.nl/en/collection?q=japanese%20print',
          },
        ],
      },
      {
        id: 'sn-theo-support',
        title: 'Theo’s financial and emotional support',
        shortLabel: "Theo’s support",
        dateLabel: '1880–1890',
        year: 1889,
        ring: 'artist',
        linkType: 'Studio context',
        angle: -110,
        focus: { x: 50, y: 55, scale: 1.4 },
        whyItMatters:
          'Without Theo’s remittances and advocacy, the asylum stay—and thus the Saint-Rémy canvases including Starry Night—would have been financially impossible.',
        context:
          'Theo van Gogh, a Paris art dealer, sent money, paints, and critique. Their letters are the primary documentary spine of Vincent’s working life.',
        sources: [
          {
            label: 'Van Gogh Letters project',
            url: 'https://vangoghletters.org/vg/',
          },
        ],
      },
    ],
  },
  {
    id: 'great-wave',
    title: 'The Great Wave off Kanagawa',
    artist: 'Katsushika Hokusai',
    artistLifespan: '1760–1849',
    creationLabel: 'c. 1830–1832',
    creationYear: 1831,
    creationYearStart: 1830,
    creationYearEnd: 1832,
    medium: 'Polychrome woodblock print; ink and color on paper',
    dimensions: 'Approx. 25.7 × 37.9 cm (ōban)',
    aspectRatio: 1280 / 860,
    museum: 'Multiple impressions (e.g., Met, British Museum)',
    location: 'Edo (Tokyo), Japan',
    imageSrc: publicAsset('artworks/great-wave.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons',
    studioProcess: {
      durationLabel: 'Design c. 1830–31; collaborative print production',
      durationNote:
        'Ukiyo-e were collaborative: Hokusai drew the design; carvers and printers produced impressions over time. No single “painting duration” applies.',
      summary:
        'First design in the series Thirty-six Views of Mount Fuji, printed with Prussian blue and other pigments by publisher Nishimuraya Yohachi (Eijudō).',
            focus: { x: 40, y: 40, scale: 1.5 },
details: [
        'Key-block carving and color blocks were executed by specialized craftsmen after Hokusai’s drawing.',
        'Early impressions emphasize deep Prussian blue; later pulls vary as blocks wore and palettes shifted.',
        'Mount Fuji appears small and stable beneath a towering claw-like wave and flailing boats.',
      ],
    },
    events: [
      {
        id: 'gw-series',
        title: 'Thirty-six Views of Mount Fuji launched',
        shortLabel: 'Fuji print series',
        dateLabel: 'c. 1830–1832',
        year: 1831,
        ring: 'artist',
        linkType: 'Direct link',
        angle: -25,
        featured: true,
        focus: { x: 55, y: 55, scale: 1.5 },
        whyItMatters:
          'The Great Wave is the opening icon of Hokusai’s Fuji series—the commercial and artistic frame that made this composition famous across Edo and later Europe.',
        context:
          'Publisher Eijudō marketed landscape prints to a broad urban audience. The series eventually expanded beyond thirty-six designs.',
        sources: [
          {
            label: 'Met — Under the Wave off Kanagawa',
            url: 'https://www.metmuseum.org/art/collection/search/45434',
          },
        ],
      },
      {
        id: 'gw-prussian-blue',
        title: 'Imported Prussian blue in ukiyo-e',
        shortLabel: 'Prussian blue',
        dateLabel: '1820s–1830s',
        year: 1829,
        ring: 'world',
        linkType: 'Studio context',
        angle: 40,
        focus: { x: 35, y: 40, scale: 1.9 },
        whyItMatters:
          'The wave’s saturated blue depends on Berlin (Prussian) blue, a relatively new import that transformed Japanese print color in Hokusai’s late career.',
        context:
          'Synthetic Prussian blue reached Japan via Dutch and Chinese trade networks and was eagerly adopted for landscapes and aizuri-e experiments.',
        sources: [
          {
            label: 'British Museum — Hokusai overview',
            url: 'https://www.britishmuseum.org/collection/animals/hokusais-great-wave',
          },
        ],
      },
      {
        id: 'gw-tempo',
        title: 'Hokusai’s late-career reinvention',
        shortLabel: 'Late-career reinvention',
        dateLabel: '1830s',
        year: 1831,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 160,
        focus: { x: 70, y: 55, scale: 1.7 },
        whyItMatters:
          'In his seventies Hokusai rebranded as Iitsu and poured energy into landscapes—The Great Wave belongs to this late flowering, not his earlier actor/courtesan work.',
        context:
          'Hokusai changed art-names repeatedly. The Fuji series cemented his reputation as a master of place and weather.',
        sources: [
          {
            label: 'Met Heilbrunn Timeline — Hokusai',
            url: 'https://www.metmuseum.org/toah/hd/hoku/hd_hoku.htm',
          },
        ],
      },
      {
        id: 'gw-edo-sea',
        title: 'Coastal shipping & Edo’s maritime world',
        shortLabel: 'Edo coastal shipping',
        dateLabel: 'Early 19th century',
        year: 1830,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: 110,
        focus: { x: 60, y: 70, scale: 1.8 },
        whyItMatters:
          'The oshiokuri-bune boats tossed under the wave were part of the coastal supply routes that fed Edo—making the print’s drama socially legible to contemporary viewers.',
        context:
          'Fast courier boats carried fish and goods along the Pacific coast toward the shogunal capital.',
        sources: [
          {
            label: 'Met collection essay context',
            url: 'https://www.metmuseum.org/art/collection/search/45434',
          },
        ],
      },
      {
        id: 'gw-tokugawa',
        title: 'Tokugawa peace under strain',
        shortLabel: 'Tokugawa strain',
        dateLabel: 'Late Edo period',
        year: 1830,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: -100,
                focus: { x: 72, y: 48, scale: 2.0 },
whyItMatters:
          'The print’s vision of nature’s power emerged in a still-closed Tokugawa order that would face foreign pressure within two decades—Fuji as calm national emblem beneath chaos.',
        context:
          'The Tenpō era (from 1830) brought famine and reform debates. Mount Fuji already carried sacred and national meanings.',
        caveat:
          'The Wave is not a political cartoon; any national reading is interpretive.',
        sources: [
          {
            label: 'Britannica — Tokugawa period',
            url: 'https://www.britannica.com/event/Tokugawa-period',
          },
        ],
      },
      {
        id: 'gw-tempo-famine',
        title: 'Tenpō famine begins',
        shortLabel: 'Tenpō famine',
        dateLabel: '1833–1837',
        year: 1833,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: 85,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Crop failures soon after the print’s first issue deepened hardship across Japan; later viewers sometimes read the wave as omen, though that is retrospective.',
        context:
          'Cold summers and poor harvests devastated northern domains, prompting the Tenpō Reforms.',
        caveat:
          'The famine postdates the design’s likely creation; influence on Hokusai’s drawing is unlikely.',
        sources: [
          {
            label: 'Britannica — Tempo era',
            url: 'https://www.britannica.com/event/Tempo-era',
          },
        ],
      },
      {
        id: 'gw-perspective',
        title: 'Western perspective absorbed into ukiyo-e',
        shortLabel: 'Western perspective',
        dateLabel: 'Late 18th–early 19th c.',
        year: 1825,
        ring: 'world',
        linkType: 'Studio context',
        angle: -155,
        focus: { x: 40, y: 35, scale: 1.85 },
        whyItMatters:
          'The plunging viewpoint and spatial recession under the wave show Hokusai’s long engagement with European perspective manuals circulating via Nagasaki.',
        context:
          'Dutch learning (rangaku) filtered scientific and artistic ideas into Edo visual culture; Hokusai experimented with these devices across decades.',
        sources: [
          {
            label: 'British Museum — Great Wave',
            url: 'https://www.britishmuseum.org/collection/animals/hokusais-great-wave',
          },
        ],
      },
      {
        id: 'gw-fuji-cult',
        title: 'Fuji pilgrimage culture',
        shortLabel: 'Fuji pilgrimage',
        dateLabel: 'Edo period',
        year: 1830,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: 200,
        focus: { x: 72, y: 48, scale: 2.15 },
        whyItMatters:
          'Mount Fuji’s tiny, steadfast presence would have resonated with pilgrims and townsfolk who knew the mountain as sacred destination and seasonal emblem.',
        context:
          'Fuji cult associations (including Fuji-kō confraternities) made the peak a mass-cultural symbol long before photography.',
        sources: [
          {
            label: 'Met — Mount Fuji in Japanese art',
            url: 'https://www.metmuseum.org/toah/hd/fjmt/hd_fjmt.htm',
          },
        ],
      },
    ],
  },
  {
    id: 'liberty',
    title: 'Liberty Leading the People',
    artist: 'Eugène Delacroix',
    artistLifespan: '1798–1863',
    creationLabel: 'Autumn 1830',
    creationYear: 1830.75,
    creationYearStart: 1830.7,
    creationYearEnd: 1830.9,
    medium: 'Oil on canvas',
    dimensions: '260 × 325 cm',
    aspectRatio: 1280 / 1027,
    museum: 'Musée du Louvre',
    location: 'Paris',
    imageSrc: publicAsset('artworks/liberty.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Louvre',
    studioProcess: {
      durationLabel: 'Roughly September–December 1830',
      durationNote:
        'Delacroix began soon after the July Revolution and finished in time for the 1831 Salon; exact day counts are not recorded.',
      summary:
        'A large studio allegory of the Trois Glorieuses, combining observed street types with a monumental female Liberty (Marianne) holding the tricolour.',
            focus: { x: 52, y: 40, scale: 1.45 },
details: [
        'Delacroix wrote that if he could not fight for the homeland, he would paint for it.',
        'Studies of street fighters, a student-type figure, and corpses structured the pyramid of bodies beneath Liberty.',
        'Shown at the Salon of 1831 and purchased by the French state.',
      ],
    },
    events: [
      {
        id: 'lib-july',
        title: 'July Revolution (Trois Glorieuses)',
        shortLabel: 'July Revolution',
        dateLabel: '27–29 July 1830',
        year: 1830.57,
        ring: 'politics',
        linkType: 'Direct link',
        angle: -20,
        featured: true,
        focus: { x: 52, y: 35, scale: 1.7 },
        whyItMatters:
          'The painting is an immediate allegorical response to the three days that overthrew Charles X—Liberty’s raised flag literalizes that uprising.',
        context:
          'Barricades rose after the king’s July Ordinances curtailed the press and dissolved the Chamber. Louis-Philippe’s July Monarchy followed.',
        sources: [
          {
            label: 'Louvre — July 28: Liberty Leading the People',
            url: 'https://www.louvre.fr/en/oeuvre-notices/july-28-liberty-leading-people',
          },
        ],
      },
      {
        id: 'lib-ordinances',
        title: 'Saint-Cloud Ordinances',
        shortLabel: 'Saint-Cloud Ordinances',
        dateLabel: '25 July 1830',
        year: 1830.56,
        ring: 'politics',
        linkType: 'Direct link',
        angle: 45,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'The ordinances that sparked the revolt are the political fuse; without them, Delacroix’s barricade allegory would not exist.',
        context:
          'Charles X and the Polignac ministry restricted press freedom, dissolved the Chamber, and altered electoral law—provoking Parisian resistance.',
        sources: [
          {
            label: 'Britannica — July Revolution',
            url: 'https://www.britannica.com/event/July-Revolution',
          },
        ],
      },
      {
        id: 'lib-letter',
        title: 'Delacroix resolves to “paint for the homeland”',
        shortLabel: 'Paint for homeland',
        dateLabel: 'October 1830',
        year: 1830.79,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 175,
        focus: { x: 50, y: 40, scale: 1.5 },
        whyItMatters:
          'His own wording frames the canvas as civic duty—clarifying that the work was conceived as public allegory, not private mythology.',
        context:
          'In correspondence that autumn he described working on a modern subject tied to the recent fighting.',
        sources: [
          {
            label: 'Louvre notice',
            url: 'https://www.louvre.fr/en/oeuvre-notices/july-28-liberty-leading-people',
          },
        ],
      },
      {
        id: 'lib-salon',
        title: 'Salon of 1831 exhibition',
        shortLabel: 'Salon of 1831',
        dateLabel: '1831',
        year: 1831.3,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 200,
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'Public exhibition cemented the image as the visual shorthand of 1830—and exposed it to state purchase and later political discomfort.',
        context:
          'The July Monarchy bought the painting, then periodically withheld it from view when its revolutionary charge felt inconvenient.',
        sources: [
          {
            label: 'Louvre — oeuvre notice',
            url: 'https://www.louvre.fr/en/oeuvre-notices/july-28-liberty-leading-people',
          },
        ],
      },
      {
        id: 'lib-notre-dame',
        title: 'Notre-Dame on the horizon',
        shortLabel: 'Notre-Dame horizon',
        dateLabel: 'July 1830 / painted 1830',
        year: 1830.6,
        ring: 'politics',
        linkType: 'Direct link',
        angle: -110,
        focus: { x: 78, y: 42, scale: 2.2 },
        whyItMatters:
          'The cathedral towers locate the allegory in Paris and recall fighting around the Île de la Cité—anchoring myth in a real cityscape.',
        context:
          'Delacroix sets Liberty amid smoke with Notre-Dame recognizable in the distance, blending reportage and allegory.',
        sources: [
          {
            label: 'Louvre notice',
            url: 'https://www.louvre.fr/en/oeuvre-notices/july-28-liberty-leading-people',
          },
        ],
      },
      {
        id: 'lib-press',
        title: 'Press freedom as revolutionary cause',
        shortLabel: 'Press freedom',
        dateLabel: '1830',
        year: 1830.5,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: 95,
        focus: { x: 50, y: 55, scale: 1.4 },
        whyItMatters:
          'Attacks on journalists helped ignite the Trois Glorieuses; the painting’s street coalition echoes the broad social anger those press laws unleashed.',
        context:
          'Liberal newspapers mobilized opinion against the Ordinances, making print culture central to the revolt’s spark.',
        sources: [
          {
            label: 'Britannica — July Revolution',
            url: 'https://www.britannica.com/event/July-Revolution',
          },
        ],
      },
      {
        id: 'lib-romanticism',
        title: 'Romantic history painting at full pitch',
        shortLabel: 'Romantic history',
        dateLabel: '1820s–1830s',
        year: 1828,
        ring: 'world',
        linkType: 'Studio context',
        angle: -155,
        focus: { x: 55, y: 30, scale: 1.8 },
        whyItMatters:
          'Delacroix’s color, motion, and allegorical body language continue the Romantic challenge to neoclassical restraint—Liberty is as much style manifesto as news image.',
        context:
          'After successes such as The Death of Sardanapalus (1827), he was the leading Romantic painter in Paris when 1830 erupted.',
        sources: [
          {
            label: 'Met — Romanticism',
            url: 'https://www.metmuseum.org/toah/hd/roma/hd_roma.htm',
          },
        ],
      },
      {
        id: 'lib-louis-philippe',
        title: 'Louis-Philippe becomes “Citizen King”',
        shortLabel: 'Citizen King',
        dateLabel: 'August 1830',
        year: 1830.6,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: 140,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'The regime that emerged from the barricades soon bought—and later sequestered—the painting, revealing how contested its revolutionary message remained.',
        context:
          'The Duke of Orléans accepted the throne as Louis-Philippe I, promising a more bourgeois constitutional monarchy.',
        sources: [
          {
            label: 'Britannica — Louis-Philippe',
            url: 'https://www.britannica.com/biography/Louis-Philippe',
          },
        ],
      },
    ],
  },
  {
    id: 'pearl-earring',
    title: 'Girl with a Pearl Earring',
    artist: 'Johannes Vermeer',
    artistLifespan: '1632–1675',
    creationLabel: 'c. 1665',
    creationYear: 1665,
    creationYearStart: 1664,
    creationYearEnd: 1667,
    medium: 'Oil on canvas',
    dimensions: '44.5 × 39 cm',
    aspectRatio: 1861 / 2663,
    museum: 'Mauritshuis',
    location: 'The Hague',
    imageSrc: publicAsset('artworks/pearl-earring.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Mauritshuis',
    studioProcess: {
      durationLabel: 'Unknown; likely weeks to a few months',
      durationNote:
        'No contracts or diaries survive for this painting. Duration is inferred from Vermeer’s small output and layered technique.',
      summary:
        'A tronie (character study) rather than a documented portrait: a girl in exoticizing turban and oversized pearl-like earring, built with careful optical effects and ultramarine.',
            focus: { x: 50, y: 42, scale: 1.55 },
details: [
        'Infrared and other technical studies show adjustments to the earring, headscarf, and soft focus transitions.',
        'Vermeer’s camera obscura debates continue; whether or not he used optics, the painting stages a momentary turn toward the viewer.',
        'The “pearl” may be glass or varnished material—its scale is improbably large for a real pearl.',
      ],
    },
    events: [
      {
        id: 'pe-tronie',
        title: 'Tronie tradition in Dutch painting',
        shortLabel: 'Tronie tradition',
        dateLabel: '17th century',
        year: 1665,
        ring: 'artist',
        linkType: 'Studio context',
        angle: -30,
        featured: true,
        focus: { x: 50, y: 45, scale: 1.6 },
        whyItMatters:
          'Reading the work as a tronie—not a named portrait—explains the costume fantasy and intimate address without inventing a biographical sitter story.',
        context:
          'Dutch painters sold tronies as studies of expression, costume, and light. Vermeer’s girl belongs to that market category at the Mauritshuis.',
        sources: [
          {
            label: 'Mauritshuis — Girl with a Pearl Earring',
            url: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/',
          },
        ],
      },
      {
        id: 'pe-ultramarine',
        title: 'Costly ultramarine in the turban',
        shortLabel: 'Costly ultramarine',
        dateLabel: 'c. 1665',
        year: 1665,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 35,
        focus: { x: 48, y: 28, scale: 2.2 },
        whyItMatters:
          'Natural ultramarine (lapis lazuli) was among the most expensive pigments; its use signals ambition and careful material choice in a small canvas.',
        context:
          'Technical examination of Vermeer’s blues confirms high-quality ultramarine in several works of the mid-1660s.',
        sources: [
          {
            label: 'Mauritshuis collection page',
            url: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/',
          },
        ],
      },
      {
        id: 'pe-delft',
        title: 'Vermeer working in Delft',
        shortLabel: 'Vermeer in Delft',
        dateLabel: '1650s–1675',
        year: 1665,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 155,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'The painting belongs to Vermeer’s Delft maturity—slow production, domestic interiors, and optical refinement—rather than Amsterdam’s larger portrait industry.',
        context:
          'Documented in Delft guild records, Vermeer painted few works; each surviving canvas concentrates extraordinary craft.',
        sources: [
          {
            label: 'Essential Vermeer — chronology',
            url: 'https://www.essentialvermeer.com/',
          },
        ],
      },
      {
        id: 'pe-anglo-dutch',
        title: 'Second Anglo-Dutch War',
        shortLabel: 'Anglo-Dutch War',
        dateLabel: '1665–1667',
        year: 1665.5,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: -100,
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'While Vermeer painted quiet interiors and tronies, the Dutch Republic was at war with England—reminding us how sealed his studio world could feel against geopolitics.',
        context:
          'Naval conflict disrupted trade. Vermeer’s later financial troubles intensified after the 1672 disaster year, but mid-1660s Delft still supported elite patronage.',
        caveat:
          'No evidence the war is depicted or directly referenced in this painting.',
        sources: [
          {
            label: 'Britannica — Anglo-Dutch Wars',
            url: 'https://www.britannica.com/event/Anglo-Dutch-Wars',
          },
        ],
      },
      {
        id: 'pe-republic',
        title: 'Dutch Republic’s Golden Age wealth',
        shortLabel: 'Golden Age wealth',
        dateLabel: 'Mid-17th century',
        year: 1660,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: 90,
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'A prosperous burgher market for cabinet pictures made possible Vermeer’s small, labor-intensive panels and canvases sold outside princely courts.',
        context:
          'Global trade through the VOC and urban fashions for refined domestic art flourished even as political storms gathered.',
        sources: [
          {
            label: 'Met — Dutch Golden Age',
            url: 'https://www.metmuseum.org/toah/hd/duyt/hd_duyt.htm',
          },
        ],
      },
      {
        id: 'pe-optics',
        title: 'Camera obscura debates',
        shortLabel: 'Camera obscura',
        dateLabel: '17th century / modern scholarship',
        year: 1665,
        ring: 'world',
        linkType: 'Studio context',
        angle: -150,
        focus: { x: 58, y: 48, scale: 2.3 },
        whyItMatters:
          'Soft-focus highlights and spatial compression fuel arguments that Vermeer used optical devices—shaping how we understand the girl’s luminous presence.',
        context:
          'Scholars disagree on whether a camera obscura was essential. What is clear is Vermeer’s exceptional control of tonal transitions.',
        caveat:
          'Optical use remains a hypothesis; it is not proven for this specific work.',
        sources: [
          {
            label: 'Mauritshuis — Girl with a Pearl Earring',
            url: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/',
          },
        ],
      },
      {
        id: 'pe-turban',
        title: 'Orientalizing costume fashions',
        shortLabel: 'Costume fashions',
        dateLabel: '17th century',
        year: 1664,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: 120,
        focus: { x: 45, y: 22, scale: 2.0 },
        whyItMatters:
          'The turban and jacket are studio costume, not ethnographic reportage—part of a European taste for “exotic” dress in tronies and tronies-like portraits.',
        context:
          'Dutch painters frequently dressed models in imagined Near Eastern or Ottoman-inspired garments for character studies.',
        sources: [
          {
            label: 'Mauritshuis interpretation',
            url: 'https://www.mauritshuis.nl/en/our-collection/artworks/670-girl-with-a-pearl-earring/',
          },
        ],
      },
      {
        id: 'pe-guild',
        title: 'Guild of Saint Luke membership',
        shortLabel: 'Guild membership',
        dateLabel: 'From 1653',
        year: 1653,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 205,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Guild membership authorized Vermeer to sell paintings professionally in Delft—the institutional baseline for every canvas that followed, including this one.',
        context:
          'He joined the Delft painters’ guild in December 1653 and later served in guild office.',
        sources: [
          {
            label: 'Essential Vermeer — documents',
            url: 'https://www.essentialvermeer.com/',
          },
        ],
      },
    ],
  },
  {
    id: 'raft-medusa',
    title: 'The Raft of the Medusa',
    artist: 'Théodore Géricault',
    artistLifespan: '1791–1824',
    creationLabel: '1818–1819',
    creationYear: 1819,
    creationYearStart: 1818,
    creationYearEnd: 1819.7,
    medium: 'Oil on canvas',
    dimensions: '491 × 716 cm',
    aspectRatio: 1280 / 874,
    museum: 'Musée du Louvre',
    location: 'Paris',
    imageSrc: publicAsset('artworks/raft-medusa.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Louvre',
    studioProcess: {
      durationLabel: 'About 18 months of research and painting',
      durationNote:
        'Preparatory work included interviews, wax models, and cadaver studies; the huge canvas was completed for the Salon of 1819.',
      summary:
        'Géricault reconstructed the 1816 Méduse shipwreck as a modern history painting: survivors sight a rescue ship from a makeshift raft after days of horror.',
            focus: { x: 55, y: 50, scale: 1.4 },
details: [
        'He interviewed survivors including carpenter Correard and surgeon Savigny and built a scale model of the raft.',
        'Studied bodies in hospitals and morgues to render dying flesh without academic idealization.',
        'Exhibited at the 1819 Salon under a cautious title (“Scene of Shipwreck”) yet read immediately as political critique.',
      ],
    },
    events: [
      {
        id: 'rm-wreck',
        title: 'Wreck of the Méduse',
        shortLabel: 'Méduse shipwreck',
        dateLabel: '2 July 1816',
        year: 1816.5,
        ring: 'politics',
        linkType: 'Direct link',
        angle: -25,
        featured: true,
        focus: { x: 55, y: 55, scale: 1.5 },
        whyItMatters:
          'The painting restages a real naval disaster caused by an incompetent royalist captain—turning journalism into monumental history painting.',
        context:
          'The frigate Méduse ran aground off West Africa. About 150 people were abandoned on a raft; only 15 survived when rescued.',
        sources: [
          {
            label: 'Louvre — The Raft of the Medusa',
            url: 'https://www.louvre.fr/en/oeuvre-notices/raft-medusa',
          },
        ],
      },
      {
        id: 'rm-survivors',
        title: 'Survivors’ testimony published',
        shortLabel: "Survivors’ testimony",
        dateLabel: '1817',
        year: 1817,
        ring: 'politics',
        linkType: 'Direct link',
        angle: 40,
        focus: { x: 70, y: 35, scale: 1.9 },
        whyItMatters:
          'Savigny and Correard’s account gave Géricault narrative specifics—and made the scandal public before he stretched the canvas.',
        context:
          'Their book accused officers of negligence and exposed cannibalism and violence on the raft, embarrassing the Bourbon Restoration.',
        sources: [
          {
            label: 'Louvre notice',
            url: 'https://www.louvre.fr/en/oeuvre-notices/raft-medusa',
          },
        ],
      },
      {
        id: 'rm-morgue',
        title: 'Hospital and morgue studies',
        shortLabel: 'Morgue studies',
        dateLabel: '1818–1819',
        year: 1818.7,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 155,
        focus: { x: 30, y: 70, scale: 2.0 },
        whyItMatters:
          'The painting’s unflinching bodies come from direct study of death—Géricault’s process is inseparable from its moral shock.',
        context:
          'He brought severed limbs into the studio and sketched dying patients to capture the tones of decay.',
        sources: [
          {
            label: 'Louvre — Raft of the Medusa',
            url: 'https://www.louvre.fr/en/oeuvre-notices/raft-medusa',
          },
        ],
      },
      {
        id: 'rm-model',
        title: 'Scale model of the raft',
        shortLabel: 'Raft scale model',
        dateLabel: '1818',
        year: 1818.4,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 200,
        focus: { x: 50, y: 60, scale: 1.7 },
        whyItMatters:
          'Carpenter’s measurements and a physical model let Géricault engineer the diagonal surge of figures toward the distant Argus.',
        context:
          'Working with survivors, he reconstructed the raft’s dimensions to stage bodies convincingly on a tilting plane.',
        sources: [
          {
            label: 'Louvre notice',
            url: 'https://www.louvre.fr/en/oeuvre-notices/raft-medusa',
          },
        ],
      },
      {
        id: 'rm-restoration',
        title: 'Bourbon Restoration politics',
        shortLabel: 'Bourbon Restoration',
        dateLabel: '1814–1830',
        year: 1818,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: -105,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Appointing an inexperienced émigré captain was widely blamed on Restoration patronage—so the canvas was received as liberal indictment.',
        context:
          'Louis XVIII’s regime restored many royalists to posts. The Méduse affair became a cause célèbre against aristocratic incompetence.',
        sources: [
          {
            label: 'Britannica — Bourbon Restoration',
            url: 'https://www.britannica.com/event/Restoration-French-history-1814-1830',
          },
        ],
      },
      {
        id: 'rm-salon-1819',
        title: 'Salon of 1819 controversy',
        shortLabel: 'Salon of 1819',
        dateLabel: '1819',
        year: 1819.5,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 95,
        focus: { x: 50, y: 45, scale: 1.4 },
        whyItMatters:
          'Public exhibition turned private studio research into political theater; critics argued over taste, scale, and message.',
        context:
          'Hung at the Salon, the vast canvas polarized viewers even under a neutral shipwreck title.',
        sources: [
          {
            label: 'Louvre notice',
            url: 'https://www.louvre.fr/en/oeuvre-notices/raft-medusa',
          },
        ],
      },
      {
        id: 'rm-abolition',
        title: 'Slavery & the Senegal expedition',
        shortLabel: 'Senegal expedition',
        dateLabel: '1816 context',
        year: 1816,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: -155,
        focus: { x: 72, y: 28, scale: 2.1 },
        whyItMatters:
          'The Méduse was sailing to reassert French control in Senegal; the human disaster unfolded inside colonial ambition, widening the painting’s historical frame.',
        context:
          'France’s colonial return after Napoleon intertwined naval logistics with the unfinished politics of the slave trade.',
        caveat:
          'Géricault’s focus is the raft’s survivors; colonial critique is contextual, not an explicit abolitionist program in the canvas.',
        sources: [
          {
            label: 'Louvre — Raft of the Medusa',
            url: 'https://www.louvre.fr/en/oeuvre-notices/raft-medusa',
          },
        ],
      },
      {
        id: 'rm-romantic',
        title: 'Modern subject for Romantic painting',
        shortLabel: 'Modern subject',
        dateLabel: '1810s–1820s',
        year: 1819,
        ring: 'world',
        linkType: 'Studio context',
        angle: 125,
        focus: { x: 55, y: 40, scale: 1.6 },
        whyItMatters:
          'Choosing a newspaper scandal over antique myth helped define French Romanticism’s claim on contemporary life at epic scale.',
        context:
          'Géricault and soon Delacroix pushed history painting toward current events, emotion, and unstable composition.',
        sources: [
          {
            label: 'Met — Romanticism',
            url: 'https://www.metmuseum.org/toah/hd/roma/hd_roma.htm',
          },
        ],
      },
    ],
  },
  {
    id: 'impression-sunrise',
    title: 'Impression, Sunrise',
    artist: 'Claude Monet',
    artistLifespan: '1840–1926',
    creationLabel: 'November 1872 (dated 1872)',
    creationYear: 1872.85,
    creationYearStart: 1872.8,
    creationYearEnd: 1872.9,
    medium: 'Oil on canvas',
    dimensions: '48 × 63 cm',
    aspectRatio: 1280 / 993,
    museum: 'Musée Marmottan Monet',
    location: 'Paris',
    imageSrc: publicAsset('artworks/impression-sunrise.jpg'),
    imageCredit: 'Public domain · Wikimedia Commons / Musée Marmottan Monet',
    studioProcess: {
      durationLabel: 'Likely a short campaign; exact hours unknown',
      durationNote:
        'Monet dated the canvas 1872; traditional accounts place the view in Le Havre harbor at sunrise. Session length is not documented.',
      summary:
        'A rapidly brushed harbor sketch of mist, boats, and an orange sun—shown in 1874 as Impression, Sunrise and later used (sometimes mockingly) to name Impressionism.',
            focus: { x: 60, y: 40, scale: 1.5 },
details: [
        'Painted from a hotel or harbor vantage in Monet’s home port of Le Havre.',
        'Loose broken color and visible strokes prioritize atmospheric effect over finish.',
        'Catalogued at the 1874 exhibition as Impression, soleil levant.',
      ],
    },
    events: [
      {
        id: 'is-1874-show',
        title: 'First Impressionist exhibition',
        shortLabel: 'First Impressionists',
        dateLabel: 'April–May 1874',
        year: 1874.3,
        ring: 'artist',
        linkType: 'Direct link',
        angle: -20,
        featured: true,
        focus: { x: 50, y: 50, scale: 1.4 },
        whyItMatters:
          'Shown at Nadar’s studio with the Société Anonyme, the painting supplied both a title and a lightning rod for critics—and ultimately a movement name.',
        context:
          'Monet, Renoir, Degas, Pissarro, Morisot and others staged an independent show outside the official Salon.',
        sources: [
          {
            label: 'Musée Marmottan Monet',
            url: 'https://www.marmottan.fr/en/notice/impression-sunrise/',
          },
        ],
      },
      {
        id: 'is-leroy',
        title: 'Louis Leroy’s satirical review',
        shortLabel: "Leroy’s review",
        dateLabel: '25 April 1874',
        year: 1874.3,
        ring: 'world',
        linkType: 'Direct link',
        angle: 45,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Leroy mocked the “impression” of the harbor scene in Le Charivari; the insult stuck and rebranded the group.',
        context:
          'His dialogue review ridiculed unfinished surfaces. Artists gradually adopted “Impressionists” as a badge.',
        sources: [
          {
            label: 'Marmottan — Impression, Sunrise',
            url: 'https://www.marmottan.fr/en/notice/impression-sunrise/',
          },
        ],
      },
      {
        id: 'is-le-havre',
        title: 'Le Havre harbor at dawn',
        shortLabel: 'Le Havre dawn',
        dateLabel: 'November 1872',
        year: 1872.85,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 155,
        focus: { x: 55, y: 55, scale: 1.6 },
        whyItMatters:
          'The industrial port of Monet’s childhood supplies the motif: cranes, clippers, and smoke dissolved into orange light.',
        context:
          'Monet repeatedly painted Normandy coasts and harbors; this view crystallizes mist and commerce in a few tones.',
        sources: [
          {
            label: 'Marmottan notice',
            url: 'https://www.marmottan.fr/en/notice/impression-sunrise/',
          },
        ],
      },
      {
        id: 'is-franco-prussian',
        title: 'Aftermath of the Franco-Prussian War',
        shortLabel: 'Franco-Prussian War',
        dateLabel: '1870–1871',
        year: 1871,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: -100,
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'Monet had fled to London during the war; the 1872 harbor painting arrives in a France rebuilding after defeat and the Commune—quiet industry after catastrophe.',
        context:
          'Defeat by Prussia, the fall of Napoleon III, and the Paris Commune reshaped French politics just before Impressionism’s public debut.',
        caveat:
          'The canvas does not depict war; the link is biographical and national context.',
        sources: [
          {
            label: 'Britannica — Franco-Prussian War',
            url: 'https://www.britannica.com/event/Franco-German-War',
          },
        ],
      },
      {
        id: 'is-third-republic',
        title: 'Early Third Republic',
        shortLabel: 'Third Republic',
        dateLabel: 'From 1870',
        year: 1872,
        ring: 'politics',
        linkType: 'Historical backdrop',
        angle: 95,
        focus: { x: 50, y: 50, scale: 1.3 },
        whyItMatters:
          'A fragile new republic formed the civic backdrop for artists seeking markets and exhibitions beyond state Salon control.',
        context:
          'Republican institutions coexisted with monarchist factions; cultural life slowly reorganized in the early 1870s.',
        sources: [
          {
            label: 'Britannica — Third Republic',
            url: 'https://www.britannica.com/topic/Third-Republic-French-history',
          },
        ],
      },
      {
        id: 'is-tubes',
        title: 'Portable paint tubes & outdoor practice',
        shortLabel: 'Paint tubes',
        dateLabel: 'Mid–late 19th century',
        year: 1870,
        ring: 'world',
        linkType: 'Studio context',
        angle: -155,
        focus: { x: 62, y: 42, scale: 2.0 },
        whyItMatters:
          'Industrial paint tubes and brighter pigments enabled rapid outdoor or near-motif work—the practical basis of Impressionist sketch aesthetics.',
        context:
          'Collapsible tin tubes (widely available by mid-century) freed painters from grinding all color in studio before going out.',
        sources: [
          {
            label: 'National Gallery — Impressionism overview',
            url: 'https://www.nationalgallery.org.uk/paintings/learn-about-art/guide-to-impressionism',
          },
        ],
      },
      {
        id: 'is-haussmann',
        title: 'Modern Paris & new art markets',
        shortLabel: 'New art markets',
        dateLabel: '1850s–1870s',
        year: 1870,
        ring: 'world',
        linkType: 'Historical backdrop',
        angle: 120,
        focus: { x: 40, y: 60, scale: 1.7 },
        whyItMatters:
          'A rebuilt capital, rail tourism, and dealer networks created audiences for sketches of modern life and light—including harbor impressions sold outside academic taste.',
        context:
          'Haussmannization and expanding rail linked Normandy resorts and ports to Parisian collectors.',
        sources: [
          {
            label: 'Met — Impressionism: Art and Modernity',
            url: 'https://www.metmuseum.org/toah/hd/imml/hd_imml.htm',
          },
        ],
      },
      {
        id: 'is-dating',
        title: 'Dating debates around the canvas',
        shortLabel: 'Dating debates',
        dateLabel: '1872 / sometimes questioned',
        year: 1872.85,
        ring: 'artist',
        linkType: 'Studio context',
        angle: 205,
        focus: { x: 50, y: 50, scale: 1.35 },
        whyItMatters:
          'Monet signed the work 1872; some historians have debated whether a later revisit occurred, so honest presentation keeps the traditional November 1872 Le Havre account while noting uncertainty.',
        context:
          'Museum scholarship generally accepts the 1872 date associated with Monet’s stay in Le Havre.',
        caveat:
          'As with many Impressionist sketches, precise day-by-day studio logs do not survive.',
        sources: [
          {
            label: 'Musée Marmottan Monet',
            url: 'https://www.marmottan.fr/en/notice/impression-sunrise/',
          },
        ],
      },
    ],
  },
]

export const artworks: Artwork[] = [...coreArtworks, ...extraArtworks]

export const defaultArtworkId = 'starry-night'

export function getArtworkById(id: string): Artwork | undefined {
  return artworks.find((artwork) => artwork.id === id)
}

export function searchArtworks(query: string): Artwork[] {
  const q = query.trim().toLowerCase()
  if (!q) return artworks
  return artworks.filter(
    (artwork) =>
      artwork.title.toLowerCase().includes(q) ||
      artwork.artist.toLowerCase().includes(q),
  )
}
