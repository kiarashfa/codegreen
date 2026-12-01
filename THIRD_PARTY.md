# Third-party material

ConStyx includes or relies on the third-party material listed here. Each item stays under its own license, and the KFA Source-Available License does not apply to it.

## Software

| Name | Used for | License |
| --- | --- | --- |
| [React](https://react.dev/) | User interface | MIT |
| [React DOM](https://react.dev/) | Rendering the interface in the browser | MIT |
| [React Router](https://github.com/remix-run/react-router) | Page routing (`react-router-dom`) | MIT |
| [three.js](https://threejs.org/) | Real-time 3D simulations and shader scenes | MIT |
| meshoptimizer decoder | Decoding the compressed 3D scene files (shipped with three.js) | MIT |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) | three.js scenes as React components | MIT |
| [drei](https://github.com/pmndrs/drei) | Pointer-lock controls and studio lighting for the simulations | MIT |

### Shader techniques

Credited for their lineage; the code is the project's own re-implementation.

| Technique | Lineage | Where |
| --- | --- | --- |
| CRT tube treatment (barrel curvature, aperture-grille triads, scanlines, bloom, vignette) | Standard Shadertoy/Lottes-style approach, re-implemented | `office/shader.ts` |

## Fonts

| Font | License | Source |
| --- | --- | --- |
| Share Tech Mono | SIL Open Font License 1.1, with Reserved Font Name "Share" | Carrois Type Design, Ralph du Carrois; self-hosted through [Fontsource](https://fontsource.org/fonts/share-tech-mono) |

A subset of Share Tech Mono is also bundled in `scripts/brand/fonts/` (license text in `FONT-LICENSES.txt`) for the script that draws the social image; it is not served by the site.

## Data and services

| Name | Used for | Terms |
| --- | --- | --- |
| Google Analytics | Counting visits, only if the visitor accepts it in the cookie bar | Google's terms for Google Analytics |
| YouTube (privacy-enhanced mode) | The video on the White Room television, loaded only when the visitor switches it on | YouTube's terms |

## Media

ConStyx is an unofficial, non-commercial fan tribute; *The Matrix* and related imagery are © Warner Bros. (see the note in the README). The assets below are CC0, and the shader techniques above are original implementations of public techniques, so nothing here legally requires attribution; the project credits them voluntarily.

### Textures (CC0, Poly Haven)

Diffuse maps only, downsized to 512 x 512 JPEG.

| File | Source | Used in |
| --- | --- | --- |
| `src/pages/sanctuary/scenes/office/textures/partition_fabric.jpg` | [poly_wool_herringbone](https://polyhaven.com/a/poly_wool_herringbone) | MetaCortex cubicle partitions |
| `src/pages/sanctuary/scenes/office/textures/desk_veneer.jpg` | [oak_veneer_01](https://polyhaven.com/a/oak_veneer_01) | MetaCortex desk laminate |
| `src/pages/sanctuary/scenes/office/textures/office_carpet.jpg` | [dirty_carpet](https://polyhaven.com/a/dirty_carpet) | MetaCortex floor |
| `src/pages/sanctuary/scenes/bridge/textures/wet_asphalt.jpg` | [worn_asphalt](https://polyhaven.com/a/worn_asphalt) | Adams Street roadway |
| `src/pages/sanctuary/scenes/bridge/textures/concrete.jpg` | [concrete_wall_008](https://polyhaven.com/a/concrete_wall_008) | Adams Street viaduct arch |
| `src/pages/sanctuary/scenes/bridge/textures/brick.jpg` | [dark_brick_wall](https://polyhaven.com/a/dark_brick_wall) | Adams Street embankment walls |

### Scene models (CC0 materials, Poly Haven)

Scene geometry is original modeling. The Poly Haven maps below are blended into the baked scene textures at 1K.

| File | Source | Used in |
| --- | --- | --- |
| `src/pages/simulations/scenes/white-room/assets/white-room.glb` | [leather_red_02](https://polyhaven.com/a/leather_red_02), [dark_wood](https://polyhaven.com/a/dark_wood) | White Room armchair leather and timber frame |
| `src/pages/simulations/scenes/armory/assets/armory.glb` | [dark_wood](https://polyhaven.com/a/dark_wood) | Armory weapon stocks, grips and target frame |
| `src/pages/simulations/scenes/dojo/assets/dojo.glb` | [dark_wood](https://polyhaven.com/a/dark_wood) | Dojo timber frame, floor boards, ceiling and furniture |

### Character base mesh (CC0, MakeHuman)

MakeHuman's [license terms](https://static.makehumancommunity.org/about/license.html) place base-mesh assets under CC0 1.0.

| File | Source | Used in |
| --- | --- | --- |
| `src/pages/simulations/scenes/dojo/assets/opponent.glb` | [MakeHuman](http://www.makehumancommunity.org) base mesh, morph targets and skin weights (hm08, released as CC0) | Dojo sparring partner: head, hands and feet. Clothing, rig reduction and textures are original work. |
| `src/pages/simulations/scenes/rooftop/assets/rooftop.glb` | [MakeHuman](http://www.makehumancommunity.org) base mesh, morph targets and skin weights (hm08, released as CC0) | Rooftop figure on the far roof: head and hands. Clothing, pose and textures are original work. |
| `src/pages/simulations/scenes/bullet-time/assets/figures.glb` | [MakeHuman](http://www.makehumancommunity.org) base mesh, morph targets and skin weights (hm08, released as CC0) | Bullet-time figures (the operator and the agent): bodies, heads and hands. Clothing, hair, rig reduction, poses and textures are original work. |
| `src/pages/simulations/scenes/red-dress/assets/people.glb` | [MakeHuman](http://www.makehumancommunity.org) base mesh, morph targets and skin weights (hm08, released as CC0) | Street crowd figures: bodies, heads and hands. Clothing, hair, rig reduction, walk cycles and textures are original work. |

### Visual references (not shipped)

These works served only as references while the scenes were built. None of them is included in the repository or on the site; they are listed for credit.

- "The Matrix - Neo's Office" 3D recreation renders by [Adrien Isakovic](https://therookies.co/entries/33226): staging reference for the MetaCortex scene.
- Film stills from *The Matrix* (1999), © Warner Bros.: prop and staging reference for the White Room (wingback armchairs, console television, wine table).
- Film stills from *The Matrix* (1999), © Warner Bros.: staging reference for the Armory (steel racks, tiers of leaning long guns).
- Film stills from *The Matrix* (1999), © Warner Bros.: staging reference for the Dojo (timber hall, paper screens, tatami, alcove, sparring clothes).
- Film stills from *The Matrix* (1999), © Warner Bros.: staging reference for MetaCortex (window washers) and Adams Street (underpass, 1965 Lincoln Continental). The location is the 1926 Elizabeth Street railway viaduct, Haymarket, Sydney.

## License texts

<details>
<summary>MIT License</summary>

```
MIT License

React, React DOM: Copyright (c) Meta Platforms, Inc. and affiliates.
React Router (react-router, react-router-dom):
  Copyright (c) React Training LLC 2015-2019
  Copyright (c) Remix Software Inc. 2020-2021
  Copyright (c) Shopify Inc. 2022-2023
three.js: Copyright © 2010-2026 three.js authors
meshoptimizer decoder: Copyright (C) 2016-2026, by Arseny Kapoulkine (arseny.kapoulkine@gmail.com)
React Three Fiber (@react-three/fiber): licensed MIT in its package.json; the package ships no separate copyright line.
drei (@react-three/drei): Copyright (c) 2020 react-spring

Bundled with the packages above:
react-reconciler (inside React Three Fiber), scheduler: Copyright (c) Meta Platforms, Inc. and affiliates.
its-fine: Copyright (c) 2022-2025 Poimandres
react-use-measure: Copyright (c) 2019-2025 Poimandres
suspend-react: Copyright (c) 2021 Paul Henschel
zustand: Copyright (c) 2019 Paul Henschel
three-stdlib: Copyright (c) 2021-2023 Poimandres
@monogrid/gainmap-js: Copyright (c) 2023 MONOGRID
@babel/runtime: Copyright (c) 2014-present Sebastian McKenzie and other contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

</details>

<details>
<summary>SIL Open Font License 1.1</summary>

```
Share Tech Mono: Copyright (c) 2012, Carrois Type Design, Ralph du Carrois (www.carrois.com post@carrois.com), with Reserved Font Name 'Share'

This Font Software is licensed under the SIL Open Font License, Version 1.1.

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
```

</details>
