# Pantheon, Parthenon & Babel — Signed Distance Field Studies

Three real-time ray-marched reconstructions — the Pantheon in Rome, the Parthenon in Athens and the Tower of Babel on the plain of Shinar — built with Vue 3 and WebGL2. The architecture is drawn from signed distance fields (SDFs); there are no imported meshes or bitmap assets in the scenes.

**Live:** https://hdlopesrocha.github.io/sdf-buildings/

Use the *Pantheon / Parthenon / Babel* switch below the title to move between the three monuments.

## Run it

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

The app requires WebGL2 with hardware acceleration. If WebGL2 is unavailable, a clear error screen is shown.

Shareable camera links: `?view=rotunda&sun=0.45`, `?scene=parthenon&view=east&sun=0.45` and `?scene=babel&view=river&sun=0.45`. Sunlight is `0`–`1`.

Pantheon views: `facade`, `piazza`, `aerial`, `portico`, `columns`, `rotunda`, `apse`, `oculus`.

Parthenon views: `east`, `west`, `corner`, `colonnade`, `pediment`, `metopes`, `cella`, `athena`.

Babel views: `approach`, `river`, `gate`, `arcade`, `ramp`, `summit`, `city`, `aerial`.

## What is modelled

### The Pantheon

- The 43.3 m interior rotunda and the 43.3 m height to the oculus
- The 8.9 m oculus, 6.4 m-thick drum, and coffered dome in five rings of 28
- Seven exedrae: four rectangular and three half-domed chapels
- 16 portico columns: eight in front and two groups of four behind, with fluted shafts, entasis, base mouldings, acanthus capitals, and corner volutes
- The portico entablature, architrave, inscribed frieze, dentil cornice, pediment, raking cornices, and gilt wreath
- The bronze doors, marble doorcase, and two porch-wall statue niches
- Interior marble revetment, pilasters, aediculae, side chapels, the high altar, and the golden apse conch
- Procedural granite, travertine, brick, plaster, porphyry, serpentine, giallo, pavonazzetto, and basalt paving

The exterior is a stepped lead-sheathed dome over a brick-and-stone drum. The paving is a noise-driven set of worn basalt sampietrini. Stone relief is added through procedural normal perturbations rather than texture maps.

### The Parthenon

The second scene reconstructs the Parthenon as a completed, painted Doric temple on the Acropolis:

- An octastyle, peripteral Doric colonnade of 8 × 17 columns — 46 in all — with entasis, twenty flutes, echinus capitals and square abaci
- The three-step stylobate, architrave, triglyph-and-metope frieze, projecting cornice, marble roof and pediments
- Blue triglyphs, red metope grounds, gilded rosettes and acroteria, and the painted coffered soffits
- Pediment groups for the birth of Athena and the contest with Poseidon, with seated and striding deities, reclining corner personifications, and corner horses
- Sculpted metopes on the east and west fronts with spear-and-shield battle figures, and further carving suggested through procedural relief around the frieze
- The Panathenaic Ionic frieze around the cella and the two-storey interior order
- The chryselephantine Athena Parthenos: belted peplos with overfold and fluted drapery, ivory face and limbs, gilded aegis, Attic helmet with crest and sphinx, Nike in the extended right hand, shield with relief rings, spear, serpent and gilded plinth
- The east and west doors, pronaos, opisthodomos, cella and west chamber

The reconstruction is deliberately interpretive: the surviving sculpture is fragmentary, so the figures and painted decoration are procedural interpretations based on the temple’s recorded proportions, order and sculptural programme. Figure poses, drapery, armour and attributes follow the descriptions of Pausanias, the Parthenon’s surviving pedimental and metope fragments, and the standard reconstructions of Pheidias’ chryselephantine Athena. The result is a reconstruction of the statues as a sculptural ensemble, not a claim of exact likeness for lost faces.

### The Tower of Babel

The third scene is a new interpretation of the Tower of Babel, synthesising the great ziggurats of Mesopotamia — above all Etemenanki at Babylon and the ziggurat of Ur — with the spiral towers of later legend, such as those of Pieter Bruegel the Elder:

- A ten-stage, battered baked-brick tower rising 108 m to the tips of its gilded spires, on a 76.4 m diameter base and a 92 m stepped podium
- A continuous helical processional ramp of ten turns, carried on recessed brick arcades with projecting piers, pale segmented voussoirs, crenellated parapets, turquoise-glazed string courses and blind arched windows in the core
- A projecting cornice ring at each stage faced with lapis-blue glazed brick and cream-and-gold lozenge friezes
- A fortified lapis-glazed gatehouse with twin crenellated towers, segmented voussoir arch, cream rosettes, lozenge jamb panels, striding lions in relief, recessed cedar doors with bronze studs, and hanging Tyrian-purple banners
- A summit sanctuary of baked brick and deep-blue glaze: corner towers, an upper chamber with cream rosettes and crenellated parapet, a projecting arched portal, four gilded spires and a timber hoist with a hanging ashlar
- A Mesopotamian landscape: a winding silt-laden canal with traced reflections, a three-arch brick bridge, processional road, 16 date palms with pinnate fronds, 16 townsfolk on road, bridge and summit, a mudbrick city of courtyard houses, tower houses and domes, and a warped mosaic of irrigated fields fading into rolling steppe and distant hills
- Procedural materials: kiln-fired brick with per-brick colour drift, lime mortar joints and weather streaks; bitumen damp courses; lapis, turquoise, cream and antique-gold glazed brickwork with dust patina; mudbrick, mud plaster and reed matting; cedar, hemp rope, linen, wool and bronze; and silty water with wind ripples, sun glitter and Fresnel reflection

No trace of the biblical tower survives, so the reconstruction is necessarily interpretive. Its massing follows the measurable form of Mesopotamian ziggurats, while the helical ramp, summit shrine, glazed portal and construction hoist are an imaginative synthesis of later reconstructions and surviving Babylonian glazed architecture.

## Controls

| Action | Control |
| --- | --- |
| Move | `WASD` (hold `Shift` to run) |
| Look | Drag with the mouse, or slide one finger |
| Move forward / back | Scroll wheel, or two-finger pinch |
| Change view | View dock, or keys `1`–`8` |
| Change sunlight | Sunlight slider (morning to evening) |
| Model notes | `I` |
| Hide / show interface | `H` |
| Cycle render quality | `Q` |
| Close overlays | `Esc` |

## Rendering notes

- WebGL2 fragment-shader ray marcher over a single procedural SDF scene for each monument
- Scene shaders are compiled on demand and only the active scene program is kept on the GPU, so startup stays quick and drivers do not have to hold three large programs at once
- Temporal accumulation with sub-pixel jitter when the camera is still
- HDR render target with a soft threshold bloom and ACES-style tone mapping
- Low internal resolution is upscaled with a light sharpen pass; the quality selector trades resolution for speed
- Procedural normal detail gives stone, brick and plaster their relief; glazed brick uses a weathered ceramic response with sky reflection
- The Babel scene adds traced water reflections, a layered procedural sky with dust haze, distant hills and soft fair-weather cloud, and real cast shadows from the tower, gatehouse, palms, bridge and city

## Scope and accuracy

Dimensions follow the documented metric figures for the Pantheon and Parthenon. The model is intentionally an interpretive real-time sculpture rather than a survey: ornament, surface weathering and some modern liturgical furnishings are approximations. The Pantheon is presented in isolation, without the surrounding Piazza della Rotonda buildings or the obelisk fountain. The Babel scene is an original interpretive reconstruction rather than a record of a lost building; its scale and setting are plausible rather than archaeologically attested.

## Stack

Vue 3 · Vite · WebGL2 / GLSL ES 3.00 · No runtime 3D libraries
