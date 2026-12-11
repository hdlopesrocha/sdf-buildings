# Pantheon & Parthenon — Signed Distance Field Studies

Two real-time ray-marched reconstructions — the Pantheon in Rome and the Parthenon in Athens — built with Vue 3 and WebGL. The architecture is drawn from signed distance fields (SDFs); there are no imported meshes or bitmap assets in the scenes.

**Live:** https://hdlopesrocha.github.io/sdf-buildings/

Use the *Pantheon / Parthenon* switch below the title to move between the two monuments.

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

The app uses WebGL2 when available and falls back to WebGL1. Hardware acceleration is strongly recommended; if no WebGL context can be created, a clear error screen is shown.

On WebGL1 the shaders are rewritten to GLSL ES 1.00 at runtime. The device must support `OES_standard_derivatives` and high-precision fragment shaders. HDR render targets use `OES_texture_half_float` with `EXT_color_buffer_half_float` when available; otherwise the renderer falls back to 8-bit targets. If the full scene shader is too complex for a driver to link, the renderer automatically retries with a reduced step-count profile.

Shareable camera links: `?view=rotunda&sun=0.45` and `?scene=parthenon&view=east&sun=0.45`. Sunlight is `0`–`1`.

Pantheon views: `facade`, `piazza`, `aerial`, `portico`, `columns`, `rotunda`, `apse`, `oculus`.

Parthenon views: `east`, `west`, `corner`, `colonnade`, `pediment`, `metopes`, `cella`, `athena`.

## What is modelled

- The 43.3 m interior rotunda and the 43.3 m height to the oculus
- The 8.9 m oculus, 6.4 m-thick drum, and coffered dome in five rings of 28
- Seven exedrae: four rectangular and three half-domed chapels
- 16 portico columns: eight in front and two groups of four behind, with fluted shafts, entasis, base mouldings, acanthus capitals, and corner volutes
- The portico entablature, architrave, inscribed frieze, dentil cornice, pediment, raking cornices, and gilt wreath
- The bronze doors, marble doorcase, and two porch-wall statue niches
- Interior marble revetment, pilasters, aediculae, side chapels, the high altar, and the golden apse conch
- Procedural granite, travertine, brick, plaster, porphyry, serpentine, giallo, pavonazzetto, and basalt paving

The exterior is a stepped lead-sheathed dome over a brick-and-stone drum. The paving is a noise-driven set of worn basalt sampietrini. Stone relief is added through procedural normal perturbations rather than texture maps.

## The Parthenon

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

The camera presets are: Facade, Piazza, Aerial, Portico, Columns, Rotunda, Apse and Oculus.

## Rendering notes

- WebGL1/WebGL2 fragment-shader ray marcher over a single procedural SDF scene
- Temporal accumulation with sub-pixel jitter when the camera is still
- HDR render target with a soft threshold bloom and ACES-style tone mapping
- Low internal resolution is upscaled with a light sharpen pass; the quality selector trades resolution for speed
- Procedural normal detail gives the stone its pitted travertine, granular granite and rough basalt surfaces

## Scope and accuracy

Dimensions follow the documented metric figures for the Pantheon. The model is intentionally an interpretive real-time sculpture rather than a survey: ornament, surface weathering and some modern liturgical furnishings are approximations. The building is presented in isolation, without the surrounding Piazza della Rotonda buildings or the obelisk fountain.

## Stack

Vue 3 · Vite · WebGL 1/2 · GLSL ES 1.00/3.00 · No runtime 3D libraries
