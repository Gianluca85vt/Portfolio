---
title: "Blender 5.3 splash file: a Kuwahara per pass"
date: 2026-11-30
category: 3D
excerpt: Blender Studio published the 5.3 splash screen as a CC-BY production file. Its painterly filter runs on separate render passes rather than the finished frame.
cover: /img/blog/blender-5-3-splash-file-kuwahara-per-pass/shot-01.jpg
sources:
  - outlet: Blender Studio
    url: https://studio.blender.org/blog/blender-5-3-splash-screen-study/
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/11/28/blender-5-3-splash-screen-study-explore-the-overgrown-production-file/
artistView:
  take: "The shaders are the advertised attraction and the compositing graph is the thing worth the download. Splitting the frame into passes before the painterly filter touches it is a production decision, not a look decision, and it is the difference between a style that holds up in motion and one that chews its own silhouettes."
  works:
    - "Compositing: one Kuwahara per render pass keeps each filter's sampling window inside a single layer, so the brush texture never averages a character into the wall behind them."
    - "Shading: exposing strength, scale and axis rotation on the gouache node group turns a painterly material into a lookdev control surface a whole crew can push around."
    - "Rigging and groom: putting the fuzziness in Geometry Nodes rather than a hand-combed groom means the fur reads as brushwork at any camera distance without a per-shot pass."
  misses:
    - "Pipeline: a single 321MB scene is a study, not a starting point — the node groups in it are wired for this shot rather than factored into anything a second production could link to."
draft: true
---

Blender Studio's write-up of its own splash screen turns on one sentence about
compositing: the scene is split into render passes, and each pass gets its own
Kuwahara filter.

That is the whole painterly look, structurally. Everything else in the file —
and there is a lot of it — sits downstream of that one choice.

<figure>
  <img src="/img/blog/blender-5-3-splash-file-kuwahara-per-pass/shot-01.jpg" loading="lazy" width="1440" height="810" alt="The Blender 5.3 splash screen, a painterly frame from OVERGROWN" />
  <figcaption>The Blender 5.3 splash screen, from Blender Studio's OVERGROWN. The studio has published the scene that made it.</figcaption>
</figure>

## What was published

Blender 5.3 shipped on 10 November 2026, with native Gaussian splats and Vulkan
on by default, and it put a frame from OVERGROWN on the startup screen.
OVERGROWN is Blender Studio's feature project, co-directed by Hjalti
Hjálmarsson and Rik Schutte, set in a post-human world that plants have taken
back.

Three weeks later the studio published the file. Not a tutorial about the file —
the scene, under CC-BY, as a download. The studio's own page lists it at
321.4 MB and Blender's demo files page lists 337MB, so one of those is a
different build of the same scene; I would not plan a disk around either
number.

Opening somebody else's production scene is a particular kind of archaeology.
You are not reading a lesson someone wrote for you. You are reading the
decisions as they were left, including the ugly ones, with the names and the
muted nodes and the value somebody typed in at two in the morning still
sitting there.

## Why the filter runs per pass

The Kuwahara filter is the standard trick for making a render look painted. It
walks the image, divides the neighbourhood around each pixel into quadrants,
measures the variance in each, and takes the mean colour of the flattest one.
Flat areas go flatter, edges survive, and the output breaks into daubs that sit
somewhere between gouache and a palette knife. Blender has had it as a
compositor node since 4.0.

Run it on a finished beauty frame and it does something you did not ask for.
The sampling window does not know what it is sitting on top of, so around a
silhouette it is averaging foreground and background into the same daub. A
character's edge gets eaten. Fine groom dissolves into the wall behind it. Thin
foliage turns to mush. The frame looks painted in the flat middle of objects and
smeared everywhere that matters, which is exactly where a viewer looks.

Filter the passes separately and the problem goes away, because each filter's
window is confined to one layer. The brush texture builds up inside the
character, and inside the plants, and inside the set, and the boundaries between
them stay as crisp as their alpha. Then you composite. The frame gets its
brushwork and keeps its drawing.

It costs you a compositing graph with real structure in it, and it costs render
passes you have to keep straight, which is the trade. Most people reach for
the one node on the final image because it is one node.

## The gouache shader is a control surface

The environment shading runs through a node group that fakes painterly normal
faceting, and the part that reads as a crew having used this for months is what
it exposes: strength, scale, rotation along the axis, plus texture additions —
random scratches, sprinkles, blobs.

Nobody builds those sliders for one frame. You build them when four artists
need the same look on different sets and you have no interest in any of them
opening the node tree. The sprinkles and blobs in particular are the sort of
thing an art director asks for by pointing at a reference and saying *more of
that*, and somebody then has to make *that* a number.

Character fuzziness is Geometry Nodes, including the node tree for the
hedgehog's fur, and the shadows come from brush stroke outlines rather than
from a post-process. The blog has been through that last part: on the first
teaser, the studio solved painterly shadows by
[generating brushstroke geometry around the caster's silhouette](/blog/blender-overgrown-teaser-painterly-shadows/)
so the shadow inherits a ragged edge in three dimensions and keeps it when the
camera moves. The splash file is the same idea, visible in a working scene
instead of inferred from a video. Simon Thommes built the brushstroke tools
that do it, and they ship as a free extension.

## Publishing the file is the unusual part

Studios publish frames. Occasionally they publish a breakdown. A 300-odd
megabyte production scene under a licence that lets you ship what you make from
it is a different category of thing, and it continues a pattern: in September
the studio
[dropped the paywall on every OVERGROWN production log for a week](/blog/blender-studio-overgrown-open-doors-week/),
while the feature itself was still short of the subscriber count it needs to be
financed.

Those two facts belong next to each other. The archive is open because the
openness is the pitch — the film is the thing being funded, and the pipeline is
the thing being given away. Whether that works as a way to pay for a feature is
not settled, and I have no idea which way it goes.

What I would do with the download is skip the shaders on the first pass and open
the compositor.
