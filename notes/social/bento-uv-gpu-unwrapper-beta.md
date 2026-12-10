## LinkedIn

A UV relax is a solve, and that one word explains every progress bar you have ever watched in a UV editor.

ARAP and SLIM, the two solvers behind a modern unwrap, are iterative optimisers. They look at the whole sheet, measure how badly each triangle is stretched against its shape in 3D, nudge every vertex to bring the total error down, and then start over. Cost per iteration tracks the vertex count. A knottier mesh needs more iterations. Two curves pointing the same way, which is why fifty thousand triangles answers instantly and twelve million gives you a coffee break.

Here is the thing that has been sitting unclaimed for years: inside one of those iterations, every vertex can be evaluated without knowing what happened to any other. That is a textbook description of GPU work.

Bento UV is a solo developer taking the bet. Oleksandr Matviichuk, trading as AlexAGC Tools, has an open beta out: a standalone C++20 unwrapper and packer with GPU Live SLIM and ARAP, a Live Wire seam tool, Rectify for trim strips, and a packer that handles concave islands instead of boxing them. Stress-tested at twenty million triangles, by his own measurement.

For anyone running a pipeline the bridges matter more than the solver. One click each to Blender, Maya, 3ds Max and ZBrush over GoZ. On a dense scan, skipping the FBX round trip is the difference between seconds and writing gigabytes to disk twice.

Why now: scanning got cheap, sculpting got unbounded, and Nanite took LOD authoring off our desks while doing nothing at all about UVs. The high-poly mesh is increasingly the shipping mesh, so it reaches the UV editor at full density and expects to leave that way.

Worth knowing what you are installing. Unsigned build, one developer, a beta that phones home every few days to check its own expiry, a paid v1.0 on terms nobody has seen. Free for commercial work until 15 January 2027.

I would like to see someone time Bento, RizomUV and a plain Blender unwrap on the same ten million triangle scan, on hardware they did not pick.

#b3d #gamedev #3dart

## X

A UV relax is a solve. ARAP and SLIM are iterative optimisers that touch every vertex, measure the stretch, nudge, repeat. Cost per iteration scales with vertex count. That is the entire reason a 12M-tri scan gives you a progress bar.

The part that has sat unclaimed for years: inside one iteration, every vertex can be evaluated without knowing what happened to any other. Textbook GPU work. Nobody shipped it, because the hard bit was making an interactive editor survive the mesh.

Bento UV is one developer taking the bet. Standalone C++20 unwrapper + packer. GPU Live SLIM and ARAP, Live Wire seams, Rectify for trim, a packer that handles concave islands. Stress-tested at 20M tris — his own number, no outside benchmark yet.

The bridges are the pipeline story: one click to Blender, Maya, 3ds Max, ZBrush via GoZ. On a dense scan, skipping the FBX round trip saves more time than the solver does. Writing gigabytes to disk twice is the slowest thing in the room.

Why now: Nanite took LOD authoring off the artist's desk and did nothing whatsoever about UVs, because a texture still needs somewhere to live. So the high-poly mesh now arrives at the UV editor at full density and expects to leave that way.

Caveats worth reading: unsigned build, solo dev, offline-first app that still phones home every few days to check its beta expiry, paid v1.0 on unannounced terms. Free for commercial use until 15 Jan 2027. Fine on a machine that is not holding a deadline.
