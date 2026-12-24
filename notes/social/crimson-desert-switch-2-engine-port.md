## LinkedIn

Pearl Abyss has given the Switch 2 version of Crimson Desert a window: the first
half of 2027. Its CEO keeps repeating that it is not a simple port, and if you
have ever been on the art side of a platform conversion, that phrasing is doing
real work.

Crimson Desert does not run on Unreal. Pearl Abyss built the renderer in-house.
That one fact changes the whole shape of the job.

When a UE5 game heads to Switch 2, Epic has already written the graphics
back-end against Nintendo's API, the shader pipeline, the DLSS hookup, the
streaming defaults. The art team still has brutal amounts of cutting to do —
draw distance, foliage, shadow cascades, crowd counts — but it starts from a
renderer that boots on the hardware.

An in-house engine starts from nothing. Someone writes the back-end. Someone
gets the shader compiler emitting the right binaries. The memory allocator gets
rebuilt around a unified pool a fraction of the size, and the streaming layer
has to behave reading off a cartridge instead of an NVMe drive. None of that
shows up in a screenshot, and all of it has to exist before an artist is asked
to thin a single tree. Fifteen months after launch stops looking slow.

The upscaling choice is the part I would want to be in the room for. Switch 2
supports DLSS, which wants jittered projection, per-pixel motion vectors and a
history buffer that behaves. It also runs NDSR, Nintendo's own upscaler, which
a dataminer found in shipped code this month — one frame, no motion vectors,
nothing asked of the engine feeding it. For a team retrofitting temporal
upscaling into a renderer that was never built for it, those two options are
not remotely the same amount of work. Nintendo has published nothing about
NDSR either way.

The commercial reason is narrow and honest: Crimson Desert sold below
expectations in Japan, and Japan is where Nintendo hardware is the default.
Six million copies in under three months, with one gap on the map.

Meanwhile the same interview announced a new Desert-series MMO on that same
in-house engine. One renderer, one studio, a handheld back-end and an MMO at
once.

#gamedev #3dart

## X

Pearl Abyss has dated the Switch 2 build of Crimson Desert: first half of 2027.
Fifteen months after launch. The CEO keeps saying it is not a simple port, and
the reason is the engine, not the art.

Crimson Desert does not run on Unreal. Pearl Abyss wrote the renderer in-house.
A UE5 port inherits Epic's Switch 2 back-end, shader pipeline and DLSS hookup.
An in-house engine inherits nothing and has to build all of it first.

Graphics back-end against Nintendo's API. Shader compiler emitting the right
binaries. Memory allocator rebuilt for a unified pool a fraction the size.
Streaming layer reading off a cartridge, not NVMe. None of it shows in a
screenshot. All of it precedes any art cuts.

The upscaler choice is the interesting one. DLSS wants jittered projection,
per-pixel motion vectors, a working history buffer. NDSR — found in shipped
Switch 2 code this month — takes one frame and no motion data, so it asks
almost nothing of the engine feeding it. [image: shot-02.jpg]

Commercial motive is specific: Crimson Desert sold under expectations in Japan,
which is the one market where Nintendo hardware is the default. 6m copies in
under three months, with that gap on the map.

And the same interview announced a new Desert-series MMO on the same in-house
engine. A handheld back-end and an MMO landing on one codebase in the same
stretch is how engine teams spend a year fixing each other's regressions.
