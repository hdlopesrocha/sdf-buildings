import { VIEWS as PANTHEON_VIEWS } from './views'
import { PARTHENON_VIEWS } from './parthenonViews'

export const SCENES = {
  pantheon: {
    id: 'pantheon',
    name: 'Pantheon',
    year: 'AD 126',
    scaleLabel: '43.3 M',
    eyebrow: ['PIAZZA DELLA ROTONDA', 'ROMA'],
    subtitle: 'An architectural study in signed distance fields.',
    defaultView: 'piazza',
    views: PANTHEON_VIEWS,
    info: {
      heading: ['One sphere,', 'carved in light.'],
      intro: 'Built under Hadrian c. AD 113–126, the Pantheon remains the world’s largest unreinforced concrete dome. Its interior height and diameter are famously equal: 43.3 metres.',
      dimensions: [
        { label: 'Interior diameter', value: '43.3', unit: 'm' },
        { label: 'Height to oculus', value: '43.3', unit: 'm' },
        { label: 'Oculus diameter', value: '8.9', unit: 'm' },
        { label: 'Drum thickness', value: '6.4', unit: 'm' },
        { label: 'Portico width', value: '33.1', unit: 'm' },
        { label: 'Dome coffers', value: '5 × 28' },
      ],
      facts: [
        ['Dome shell', '6.4 m at the haunch → 1.2 m at the oculus'],
        ['Portico', '16 Egyptian granite columns with fluted shafts and acanthus capitals'],
        ['Paving', 'Basalt sampietrini setts with irregular, worn relief'],
        ['Materials', 'Procedural granite, travertine, marble, porphyry and weathered brick'],
        ['Doors', 'Original Roman bronze, 4.45 × 7.53 m'],
        ['Interior', 'Seven exedrae, four rectangular and three half-domed'],
      ],
      footnote: 'An interpretive real-time reconstruction drawn entirely with signed distance functions. Architectural dimensions are metric. Stone grain, warm travertine bedding, acanthus relief and the pitted cobbles are procedural approximations of the real materials.',
      actionLabel: 'Enter the rotunda',
      actionView: 'rotunda',
    },
  },
  parthenon: {
    id: 'parthenon',
    name: 'Parthenon',
    year: '447–432 BC',
    scaleLabel: '69.5 M',
    eyebrow: ['ACROPOLIS', 'ATHENS'],
    subtitle: 'A Doric temple in Pentelic marble.',
    defaultView: 'corner',
    views: PARTHENON_VIEWS,
    info: {
      heading: ['A temple,', 'measured in light.'],
      intro: 'Raised on the Acropolis between 447 and 432 BC, the Parthenon was the sanctuary of Athena Parthenos: an octastyle Doric temple of Pentelic marble, 69.5 × 30.9 metres, and the centrepiece of the Athenian Acropolis.',
      dimensions: [
        { label: 'Stylobate', value: '69.5 × 30.9', unit: 'm' },
        { label: 'Column height', value: '10.43', unit: 'm' },
        { label: 'Colonnade', value: '8 × 17' },
        { label: 'Outer columns', value: '46' },
        { label: 'Metopes', value: '92' },
        { label: 'Ionic frieze', value: '160', unit: 'm' },
      ],
      facts: [
        ['Order', 'Doric, peripteral, octastyle: eight columns across the fronts'],
        ['Marble', 'Pentelic marble with iron-oxide weathering and faint blue-grey veining'],
        ['Sculpture', 'Pediment groups, 92 metopes and the Panathenaic frieze'],
        ['Cult statue', 'Athena Parthenos, chryselephantine, c. 11.5 m'],
        ['Colour', 'Blue triglyphs, red taenia and gilded rosettes and acroteria'],
        ['Architects', 'Iktinos and Kallikrates; sculpture directed by Pheidias'],
      ],
      footnote: 'An interpretive reconstruction of the temple as it stood when newly completed, before the loss of its roof, sculpture and painted decoration. The carving is suggested procedurally from the surviving evidence and the Parthenon’s recorded proportions.',
      actionLabel: 'Enter the cella',
      actionView: 'cella',
    },
  },
}

export const SCENE_LIST = Object.values(SCENES)
export const SCENE_BY_ID = SCENES
