---
title: "Blender 5.3 light nodes: a ramp per light"
date: 2026-12-17
category: 3D
excerpt: EEVEE's Material Lighting nodes run a shader graph once per light, so the toon ramp on a key can differ from the one on a rim. Shader to RGB never could.
cover: /img/blog/blender-5-3-light-nodes-per-light-ramp/shot-01.jpg
sources:
  - outlet: Blender
    url: https://www.blender.org/press/blender-5-3-release/
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/12/17/material-lighting-nodes-full-control-over-light-in-eevee/
  - outlet: 80 Level
    url: https://80.lv/articles/how-to-build-an-anime-toon-shader-with-blender-5-3-s-lighting-nodes
artistView:
  take: "Blender could have shipped another fixed toon BSDF and been thanked for it. Exposing the per-light accumulation loop instead is the harder and more useful call, because it hands the same four nodes to cel work, halftone and painterly shading without the team having to guess which look people wanted."
  works:
    - "Shading: with the ramp inside the accumulation loop, a hard two-band key and a soft rim can live in one material on one mesh. That was a view-layer split before."
    - "Pipeline: the Attribute node's Light mode is the production feature here. Stylisation parameters sit on the lamp, so a lighter art-directs a shot without opening anybody's shader."
  misses:
    - "Rendering: EEVEE only. A look built on these nodes cannot be checked against a Cycles frame, which strands the stylisation in one renderer on any show that finals in the other."
    - "Performance: a graph evaluated once per light scales with light count multiplied by graph complexity, and a per-light Shadow Raycast is not a cheap instruction. No published cost figures exist yet."
draft: true
---

For years the way to build a toon shader in EEVEE was to let Blender finish the lighting and then overwrite the answer. Shader to RGB takes everything the renderer worked out for a pixel — every lamp, every shadow, the whole sum — and hands it back as a flat colour you can push through a ColorRamp. Two bands. Three bands. A gradient map, if that was the look. It works, and it has quietly made stylised rigs in Blender awkward to light.

The flattening is the cost. By the time Shader to RGB sees the shading, the lights have already been added together, so one ramp and one threshold apply to the total. A character under a hard key, a soft fill and a coloured rim gets a single banding decision across all three. Want the key to break into two hard tones while the rim stays smooth, and your options were to split the mesh, split the lights across view layers and rebuild them in the compositor, or stop fighting the renderer and [paint the light into the texture](/blog/spellbound-dormitory-hand-painted-stained-glass/) instead.

Blender 5.3, released on 10 November 2026, puts that loop in the node tree.

## Four nodes and an attribute mode

The release notes file them as Material Lighting nodes and describe them as control over how a material reacts to lights. Stylised shading is the first example given; iridescence is the second, which says something about how the team sees the feature — this is not an NPR bolt-on bolted somewhere out of the way.

**Light Accumulation** is the one doing the work. It evaluates whatever is plugged into it once for every light in the scene and adds the results together. The other three feed it from inside that loop. Light Info reports the colour, power and position of the light currently being shaded. Light Evaluation gives its diffuse and specular terms along with direction and distance. Shadow Raycast returns that one light's shadow mask on its own, which is the part Shader to RGB could never isolate.

So the ramp moves inside the loop. You are no longer remapping a finished render; you are describing what one lamp does to a surface, and Blender runs your description once per lamp. Blender's manual for Light Accumulation makes the same point about scope, listing toon and stylised shading next to "complex physical effects like iridescence".

<figure>
  <button class="video-embed" data-video="S-BrlZbK_pU" data-title="Can Blender 5.3's New Light Nodes Replace Shader to RGB?" type="button">
    <img src="/img/blog/blender-5-3-light-nodes-per-light-ramp/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from a walkthrough of Blender 5.3's new EEVEE light nodes" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>A walkthrough that puts the question directly — whether the new light nodes replace Shader to RGB. Worth watching for the node graphs rather than the verdict.</figcaption>
</figure>

## The part that belongs to the lighter

The Attribute node gained a Light mode in the same release, and it reads a custom property off the lamp object being evaluated. Tag a key with a hardness value of your own invention, tag a rim with another, and the shader picks them up as it loops.

That is a pipeline change. On a PBR show, look development and lighting are separable jobs: a lighter moves lamps and changes colour temperature, and nobody has to open a material to make the shot work. On a stylised Blender show they were welded together, because every stylisation decision lived in the shader and every shader was shared across the characters wearing it. Per-light custom properties break the weld. A sequence lead can decide that this one interior gets four-band shadows and the exterior stays two-band, and the change is on the lights, in the shot file, where a lighting note belongs.

Artists have been reaching for the same control by other routes for a long time, including the old trick of [pointing a groom's normals off a scalp proxy](/blog/stylized-hair-curves-cards-normals/) so clumps shade as one mass instead of a hundred competing surfaces. That one survives, and it is still the right answer for silhouette-level shading. But the reason it existed — no access to how light lands, so change what it lands on — is the reason that is going away.

## Where it stops

EEVEE only. Cycles ignores these nodes, so a material built around them renders as nothing recognisable in a path-traced frame. For anyone finalling in Cycles with EEVEE as a lookdev viewport, that is a hard fork in the pipeline rather than a feature, and it is worth deciding which renderer the show belongs to before building a character library on top of this.

Then cost. A node graph that runs once per light compiles into a per-light loop, so shader cost scales with the number of lights multiplied by how much graph you put inside. A per-light Shadow Raycast is not free either. Nobody has published figures, and the useful habit for now is to build the look on one lamp, as the tutorials suggest, and watch what happens to frame time as the rig fills up.

One caveat I could not confirm: two add-on listings on Superhive state that world and bounce light do not enter the light graph in 5.3, which would mean an ambient contribution arriving outside anything your node setup controls. That claim comes from vendors selling against it rather than from Blender, and the official notes found here do not address it either way. If you are planning around it, test it in your own build before you trust it.

What the feature really answers is a decade-old complaint that got rewritten as a workaround so many times people stopped calling it a complaint. Stylised lighting in Blender was a compositing problem. Now it is a shading one.
