## LinkedIn

Nintendo has had Nvidia tensor cores and a DLSS licence in the Switch 2 since
launch, and for its own games it used neither. A dataminer, OatmealDome,
reported on 8 December 2026 that first-party Switch 2 titles run something
called NDSR: an upscaler that takes a single frame, runs SMAA over it, then
enlarges it with a small network on the tensor cores. No motion vectors. No
history buffer. Nintendo has published nothing about it.

If you have shipped against a temporal upscaler, you know what it costs on the
authoring side rather than at the resolve. Every moving thing on screen has to
be honest about its motion — skinned characters, vertex-animated foliage,
scrolling UVs, particles, billboards, alpha-tested surfaces where depth and
coverage disagree by design. Anything that lies to the motion buffer ghosts,
and a smear behind a moving leaf is the first thing a reviewer records. Finding
which effect caused it is an afternoon with a debug view and a list of suspects.

A single-frame upscaler asks for none of that. Hand it a frame, get a bigger
frame, and every effect behaves the same whether the upscale is on or off. For a
company shipping handheld and docked modes of one build, that predictability is
worth paying for.

The bill arrives in anti-aliasing. No accumulated history means no free TAA, so
thin high-frequency detail crawls as the camera moves.

Now look at the games on the list.
Mario Kart World, Donkey Kong Bananza, the Ocarina of Time remake. Big clean
silhouettes, broad colour, surfaces that carry very little normal-map noise.
There is almost nothing in those frames for a spatial upscaler to ruin. Nvidia's
heavier DLSS model on the same console is used by Cyberpunk 2077 and Street
Fighter 6 — ports, made of wet asphalt and chain-link and moving speculars.

The upscaler and the art direction agree with each other. I suspect that was
designed rather than discovered.

#gamedev #realtime #technicalart

## X

OatmealDome reported on 8 Dec 2026 that first-party Switch 2 games run an
in-house upscaler called NDSR. One frame in. SMAA, then a small network on the
tensor cores enlarges it. No motion vectors, no history. Nintendo has published
nothing about it.

Nintendo had the tensor cores AND a DLSS licence, and used neither on its own
games. Cyberpunk 2077 and Street Fighter 6 take the heavier DLSS model on the
same console. Hogwarts Legacy uses the light one at 1440p. All ports.

Why skip a temporal upscaler you already have? It charges the art side rather
than the resolve. Skinned meshes, animated foliage, scrolling UVs, particles,
alpha-test — anything lying to the motion buffer ghosts, and finding which
effect did it takes an afternoon.

A single-frame upscaler asks for nothing. Every effect behaves identically
whether it is on or off, handheld or docked. The bill is anti-aliasing: no
history means no free TAA, so wires and railings crawl. SMAA in front does what
it can, which is not much.

Then look at the list. Mario Kart World, Donkey Kong Bananza, Ocarina of Time.
Big silhouettes, broad colour, almost no normal-map noise. Nothing there for a
spatial upscaler to chew on. The art direction and the upscaler agree, and that
looks designed.

Caveat worth keeping: this is read off shipped shader code, not a Nintendo
document. "Neural" is the dataminer's inference. The patent everyone read as
DLSS evidence, US 12,182,966, looks like it was describing this instead.

[image: shot-01.jpg]
