export type PhotoCategory = 'landscape' | 'portrait';

export interface PortfolioPlate {
  id: string;
  plateNumber: string;
  title: string;
  category: PhotoCategory;
  categoryLabel: string;
  location: string;
  year: string;
  imageSrc: string;
  alt: string;
  camera: string;
  lens: string;
  exposure: string;
  edition: string;
  story: string;
  aspectClassAll: string;
  colClassAll: string;
}

export const PORTFOLIO_PLATES: PortfolioPlate[] = [
  {
    id: 'lofoten-dawn',
    plateNumber: '01',
    title: 'Reinebringen Dawn',
    category: 'landscape',
    categoryLabel: 'Landscapes',
    location: 'Lofoten, Norway',
    year: '2026',
    imageSrc: '/src/assets/images/landscape_lofoten_fjord_1797414566762.jpg',
    alt: 'Jagged snow-dusted granite peaks mirrored in a calm Nordic fjord at blue hour dawn',
    camera: 'Hasselblad X2D 100C',
    lens: 'XCD 38mm f/2.5V',
    exposure: 'f/8 · 1/15s · ISO 64',
    edition: 'Edition of 15 · 24×36 in',
    story:
      'Captured forty minutes before sunrise above Reinefjord while the tidal basin held glass-still and low sea mist drifted beneath the granite ridgeline.',
    aspectClassAll: 'plate-aspect-landscape',
    colClassAll: 'col-12 col-lg-8',
  },
  {
    id: 'north-window-sculptor',
    plateNumber: '02',
    title: 'Workshop by North Light',
    category: 'portrait',
    categoryLabel: 'Portraits',
    location: 'Bergen, Norway',
    year: '2026',
    imageSrc: '/src/assets/images/portrait_monochrome_sculptor_1797414569078.jpg',
    alt: 'Black-and-white editorial portrait of an elderly woodworker standing beside a north-facing workshop window',
    camera: 'Leica M11 Monochrom',
    lens: 'Summilux-M 50mm f/1.4 ASPH',
    exposure: 'f/2.8 · 1/250s · ISO 400',
    edition: 'Edition of 12 · 16×20 in',
    story:
      'Part of the Makers monograph. Photographed in continuous overcast daylight entering a 19th-century boatbuilding timber loft.',
    aspectClassAll: 'plate-aspect-portrait plate-aspect-tall-fill',
    colClassAll: 'col-12 col-lg-4',
  },
  {
    id: 'coastal-grasses-dusk',
    plateNumber: '03',
    title: 'Autumn Headland Study',
    category: 'portrait',
    categoryLabel: 'Portraits',
    location: 'Jæren Coast, Norway',
    year: '2025',
    imageSrc: '/src/assets/images/portrait_autumn_editorial_1797414564203.jpg',
    alt: 'Environmental portrait of a woman in a charcoal wool coat standing among coastal dunes at dusk',
    camera: 'Hasselblad X2D 100C',
    lens: 'XCD 90mm f/2.5V',
    exposure: 'f/2.8 · 1/320s · ISO 100',
    edition: 'Edition of 15 · 20×24 in',
    story:
      'An environmental portrait study balancing muted North Sea storm light with autumn marram grass along the windswept coastal dunes.',
    aspectClassAll: 'plate-aspect-portrait',
    colClassAll: 'col-12 col-md-6 col-lg-4',
  },
  {
    id: 'namib-ridge-shadow',
    plateNumber: '04',
    title: 'Sossusvlei Meridian',
    category: 'landscape',
    categoryLabel: 'Landscapes',
    location: 'Namib Desert, Namibia',
    year: '2025',
    imageSrc: '/src/assets/images/landscape_namib_dunes_1797414565329.jpg',
    alt: 'Architectural desert sand dune divided cleanly between sunlit ochre and deep indigo shadow',
    camera: 'Hasselblad X2D 100C',
    lens: 'XCD 55mm f/2.5V',
    exposure: 'f/11 · 1/125s · ISO 64',
    edition: 'Edition of 15 · 24×30 in',
    story:
      'Photographed seven minutes after sunrise when low desert light bisects the wind-carved crest into warm iron-oxide sand and cool shadow.',
    aspectClassAll: 'plate-aspect-squareish plate-aspect-tall-fill',
    colClassAll: 'col-12 col-md-6 col-lg-4',
  },
  {
    id: 'zurich-architect-studio',
    plateNumber: '05',
    title: 'Studio Study IV, Zurich',
    category: 'portrait',
    categoryLabel: 'Portraits',
    location: 'Zurich, Switzerland',
    year: '2026',
    imageSrc: '/src/assets/images/portrait_studio_architect_1797414565316.jpg',
    alt: 'Moody studio portrait of an architect in a dark turtleneck against a textured slate backdrop',
    camera: 'Hasselblad X2D 100C',
    lens: 'XCD 90mm f/2.5V',
    exposure: 'f/4 · 1/160s · ISO 64',
    edition: 'Edition of 10 · 16×20 in',
    story:
      'Commissioned editorial portrait lit with a single feathered octa-modifier against hand-painted mineral slate canvas.',
    aspectClassAll: 'plate-aspect-portrait',
    colClassAll: 'col-12 col-lg-4',
  },
  {
    id: 'reynisfjara-basalt',
    plateNumber: '06',
    title: 'Atlantic Recess, Vík',
    category: 'landscape',
    categoryLabel: 'Landscapes',
    location: 'Reynisfjara, Iceland',
    year: '2024',
    imageSrc: '/src/assets/images/landscape_iceland_coast_1797414564496.jpg',
    alt: 'Long-exposure Atlantic waves sweeping over black volcanic basalt sand with sea stacks in overcast light',
    camera: 'Leica SL3',
    lens: 'APO-Summicron 35mm f/2',
    exposure: 'f/11 · 0.6s · ISO 50',
    edition: 'Edition of 15 · 24×40 in',
    story:
      'A 0.6-second shutter drag captures the retreat of North Atlantic surf across wet volcanic shingle beneath the basalt sea stacks.',
    aspectClassAll: 'plate-aspect-wide',
    colClassAll: 'col-12',
  },
];
