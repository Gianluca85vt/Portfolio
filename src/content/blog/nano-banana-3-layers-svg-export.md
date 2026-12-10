---
title: "Nano Banana 3 invents the layers it hands you"
date: 2026-12-10
category: AI
excerpt: Google's new image model pulls a flat picture apart into editable layers and exports SVG. Both are generated guesses, which changes where they belong.
cover: /img/concept/panda-colore.jpg
sources:
  - outlet: VentureBeat
    url: https://venturebeat.com/technology/googles-nano-banana-3-is-here-and-now-lets-you-spot-edit-ai-images-upscale-to-8k-and-export-svgs-via-api
  - outlet: TestingCatalog
    url: https://www.testingcatalog.com/google-launches-nano-banana-3-with-layers-and-object-editing/
  - outlet: Google
    url: https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/
artistView:
  take: "This is the first image-model release pitched at the editing half of the job rather than the generating half, and editing is the half anyone gets paid for. The cost is that every layer it hands back is partly a fresh generation, so what you receive is a comp rather than editable source."
  works:
    - "Workflow: selecting an object by clicking it is the right interface for an editing model, and the announcement describes it reading people, text and background as separate things without being told which is which. That used to be a masking pass."
    - "Pipeline: the resolution ladder bills iteration cheap and finals dear, so you lock a composition small and pay for the big one once. Anyone who has queued a render farm already works this way."
  misses:
    - "Vectors: an SVG out of a diffusion model is a trace of pixels, so expect stacked filled shapes rather than strokes, and a node count nobody chose. Line weight stops being a value you can change and becomes geometry."
    - "Provenance: SynthID and C2PA both live in the file, and one screenshot ends both. A studio leaning on metadata to tell generated from authored is leaning on nobody re-saving the image."
draft: true
---

Google released Nano Banana 3 on 8 December 2026, and the feature it leads with
is the one that will end up in real work: point at something inside a finished
image and move it, mask it, or lift it onto a layer of its own. The
announcement is built around editing rather than generating. According to the
coverage, the model sorts people, objects, text and backgrounds by itself, and
you pick one by clicking or scribbling on it. It will also give you a
transparent background, accept a hex value or a font name as a constraint,
export SVG, and upscale to 8K. The API id is `gemini-nano-banana-3`, and it
rolls out across the Gemini app, Search, the Gemini API and AI Studio.

A feature list aimed at people who have to deliver files, in other words,
rather than at people posting results. Which makes it worth reading closely.

## What is in a layer you did not draw

Pulling a picture apart is two jobs, and only one of them is hard.

Deciding where the cup ends and the table begins is segmentation, and these
models have been good at it for a while. The hard job is what sits *behind* the
cup. Lift an object onto its own layer and something has to occupy the hole it
leaves, and nobody ever photographed that. So the model paints it. The
background layer you get back is part recovered image and part fresh
generation, stitched together well enough that you will not see the seam until
you move something.

This is the difference between a decomposed file and an authored one, and it is
not a small difference. In a PSD somebody built, the pixels under the cup exist
because an artist drew them or because the photographer shot the empty table
first. The layers were always separate. A decomposed stack is a reconstruction
of a separation that never happened — slide the cup three inches left and what
appears is the model's opinion of that tablecloth.

Useful for a comp, a key-art variant, a logo that needs to sit somewhere else.
Risky the moment the file has to survive being opened by somebody else who
assumes the layers are source. And genuinely dangerous if the inpainted patch
later gets relit or retextured, because it will not respond the way the real
surface around it does.

## The SVG is a trace

Same shape of problem, different medium.

A diffusion model does not hold paths. It holds pixels. An SVG coming out the
other end has been traced, and anyone who has cleaned up an auto-traced logo
knows the question that matters is not whether it looks right. It is the node
count. A shape with twelve control points and a shape with four hundred export
to an identical-looking file and behave nothing alike as soon as you need to
edit a curve, animate the thing, or hand it to a game UI that has a budget.

Trace output also tends to arrive as stacked filled shapes rather than strokes.
That sounds like a detail. It means line weight is no longer a property you can
type a number into — it is baked into the outline, so making a line thicker
means redrawing it. For an icon set that has to stay consistent across sizes,
that is the whole job back in your lap.

The hex-value and font constraints are the part of this release I would actually
want to test. Matching a brand palette has been the standing weakness of every
image model, and a model that takes `#1B4D3E` as an instruction rather than a
suggestion would save a correction pass. Whether it holds under pressure is not
something I can judge from an announcement post.

## The ladder tells you what Google expects

VentureBeat's report puts the API price at $0.034 for a 1K image, rising
through $0.0504 at 2K and $0.113 at 4K to $0.3402 at 8K, as of the 8 December
launch. Ten times the cost for the top rung.

That spread is a design decision, not just a price. It assumes you will iterate
small and buy big once, which is how anyone who has waited on a render queue
already thinks. It also quietly tells you where the model's own confidence
sits: nobody prices the 8K output at ten times the 1K one unless the 8K pass is
doing real additional work rather than scaling up what it already made.

Outputs carry Google's SynthID watermark and C2PA metadata, which is the
industry's current answer to telling generated images from authored ones. It is
a better answer than detection — this blog has already argued that
[automated slop detectors cannot tell a render from a generation](/blog/linkedin-ai-slop-button-portfolio-work/),
because a clean 3D render trips every heuristic that generated images do. But
metadata survives exactly as long as the file does. Screenshot it, re-save it
through a tool that strips EXIF, paste it into a deck, and the provenance is
gone while the image is fine.

Where this lands in a working pipeline is roughly where the other useful
generative tools landed: early, on things that get thrown away. The blog
[mapped the places AI pays off in a 3D pipeline](/blog/ai-in-a-3d-pipeline/) in
July, and layer decomposition fits the same slot — concepting, mood, a quick
variant for a client call, reference you are going to redraw anyway. What it is
not yet is a handoff format. A layer stack you cannot vouch for, full of
regions nobody authored, is a thing you use and discard rather than a thing you
commit to a repository and build on.
