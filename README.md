# Five Monuments — Signed Distance Field Studies

Five real-time ray-marched reconstructions — the Pantheon in Rome, the Parthenon in Athens, the Tower of Babel on the plain of Shinar, the Lighthouse of Alexandria (Pharos) and the Eiffel Tower in Paris — built with Vue 3 and WebGL2. The architecture is drawn from signed distance fields (SDFs); there are no imported meshes or bitmap assets in the scenes.

**Live:** https://hdlopesrocha.github.io/sdf-buildings/

The main page is a landing page presenting each monument with a short description and an *Enter the scene* button. Inside a scene, use the *All scenes* link to return to the landing page, or the monument tabs below the title to switch directly between the five scenes.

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

Shareable camera links: `?view=rotunda&sun=0.45`, `?scene=parthenon&view=east&sun=0.45`, `?scene=babel&view=river&sun=0.45`, `?scene=pharos&view=harbour&sun=0.45` and `?scene=eiffel&view=seine&sun=0.45`. Sunlight is `0`–`1`.

Pantheon views: `facade`, `piazza`, `aerial`, `portico`, `columns`, `rotunda`, `apse`, `oculus`.

Parthenon views: `east`, `west`, `corner`, `colonnade`, `pediment`, `metopes`, `cella`, `athena`.

Babel views: `approach`, `river`, `gate`, `arcade`, `ramp`, `summit`, `city`, `aerial`.

Pharos views: `approach`, `harbour`, `base`, `gallery`, `lantern`, `statue`, `city`, `aerial`.

Eiffel Tower views: `approach`, `seine`, `base`, `first`, `second`, `summit`, `city`, `aerial`.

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

The monument now stands in a procedural Piazza della Rotonda: sampietrini paving with travertine kerbs and sidewalks, an obelisk raised on a stepped fountain with sculpted dolphins and rippling water, café tables under striped umbrellas, and surrounding Roman palazzi with terracotta roofs, chimneys, shuttered windows, shopfronts and awnings. A warm, clouded Roman sky, distant hazy rooftops and softer exterior bounce lighting complete the square.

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
- An Acropolis setting: a limestone plateau with rocky cliffs and grassy patches, the Propylaea gateway, the Erechtheion with its north and east porches and caryatid porch, and the small Temple of Athena Nike on its bastion
- Scattered olive trees with gnarled trunks and clustered canopies, plus a gridded city plain of terracotta-roofed houses and pale walls far below the plateau
- Layered mountain ridges fading into warm haze, with a richer procedural sky of sunlit clouds and a softer exterior bounce light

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

### The Lighthouse of Alexandria (Pharos)

The fourth scene reconstructs the Pharos as a Hellenistic three-tier limestone tower on a rocky islet in the harbour of Alexandria:

- A battered square lower tier on a limestone precinct, with pink-granite corner quoins, plinth, door, cornices and rows of blind arched windows
- An octagonal middle tier with its windows, cornices and balustraded gallery
- A cylindrical upper tier with sixteen fluting ribs and eight tall windows
- An open lantern ringed by eight columns, carrying a bronze brazier and a procedural fire beneath a terracotta pyramidal roof
- A gilded statue of Helios with raised torch and rayed crown at the summit
- A low limestone precinct wall with crenellations, bastions and gate, a rocky apron of weathered limestone, date palms and townsfolk
- A causeway on arched spandrel walls connecting the islet to the mainland quay, with Alexandrian whitewashed houses, terracotta roofs and dark windows
- Five sailing boats with billowed square sails in the harbour, a turquoise-green Mediterranean with wind ripples, Fresnel reflections, sun glitter and shore foam, and a layered fair-weather sky

The Pharos is a reconstruction based on literary descriptions and coins, since the building itself is lost; its three-tier massing, gallery, lantern and crowning statue follow the traditional account, while the masonry, landscape and harbour details are interpretive.

### The Eiffel Tower

The fifth scene reconstructs the Eiffel Tower at golden hour above the Champ de Mars and the Seine:

- A 330 m puddled-iron tower: four curved lattice legs that merge into a single tapering lattice shaft
- Diagonal X-bracing with horizontal belts on every face, corner rails and openwork so the sky shows through the structure
- Four decorative lattice arches springing between the legs beneath the first platform
- Three platforms at 57 m, 115 m and 276 m with friezes, railings and overhanging slabs
- A summit campanile, dome, lantern, spire and antenna mast with cross arms and an aviation beacon
- Pont d’Iéna with arched spandrel walls across the Seine, quays and trees
- The Champ de Mars with central lawn, gravel alleys, clipped gardens and rows of plane trees
- The Trocadéro side: gardens with parterres, a long reflecting basin, rows of trees and the two curved wings of the Palais de Chaillot
- Haussmann’s Paris: blocks with cream limestone facades, window grids, wrought-iron balconies, lit windows, zinc mansard roofs and chimney stacks, receding into golden haze
- A layered golden-hour sky with warm horizon glow, sunlit cloud edges and distant rooftop silhouettes

The Eiffel Tower is modelled from its documented proportions and silhouette; the lattice pattern, surrounding city blocks and palace wings are procedural interpretation rather than a survey of individual members and buildings.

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
- The landing page renders no WebGL; a renderer is created when entering a scene and disposed when returning home
- Scene shaders are compiled on demand and only the active scene program is kept on the GPU, so startup stays quick and drivers do not have to hold several large programs at once
- Scene compilation is asynchronous (polling `KHR_parallel_shader_compile`) while the loading screen stays static, avoiding GPU-watchdog context loss during long links; if a context is still lost, it is restored and the scene recompiled automatically
- Temporal accumulation with sub-pixel jitter when the camera is still
- HDR render target with a soft threshold bloom and ACES-style tone mapping
- Low internal resolution is upscaled with a light sharpen pass; the quality selector trades resolution for speed
- Procedural normal detail gives stone, brick and plaster their relief; glazed brick, iron, zinc and windows use weathered or reflective responses
- The Pantheon, Parthenon, Babel, Pharos and Eiffel scenes all include procedural surroundings, layered skies with atmospheric haze, and cast shadows from their architecture and immediate setting (the Babel, Pharos and Eiffel scenes also add traced water reflections)

## Scope and accuracy

Dimensions follow the documented metric figures for the Pantheon, Parthenon and Eiffel Tower. The model is intentionally an interpretive real-time sculpture rather than a survey: ornament, surface weathering and some modern liturgical furnishings are approximations. The Piazza della Rotonda palazzi, café fronts, fountain and obelisk are stylised procedural surroundings; likewise the Parthenon’s Acropolis ensemble (Propylaea, Erechtheion, Temple of Athena Nike), olive groves, cliff landscape and Athens city plain are interpretive reconstructions of the site’s setting rather than measured records. The Babel and Pharos scenes are interpretive reconstructions rather than records of lost buildings; the Eiffel Tower’s lattice members, Parisian surroundings and landmarks are stylised procedural approximations. Scales and settings are plausible rather than archaeologically or architecturally exact.

## Stack

Vue 3 · Vite · WebGL2 / GLSL ES 3.00 · No runtime 3D libraries
