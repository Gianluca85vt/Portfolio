## LinkedIn

The first thing I check on any simulation tool is the export list, and Flo-Dynamics passes that test before I have looked at a single frame of its footage.

It went on sale on 1 December: a node-based, GPU-accelerated multiphysics add-on for Blender from Stx VFX, built by Theodor Flo-Groeneboom and used in-house at Rebel Unit before it became a product. Nine solvers — XPBD for cloth, soft bodies and particles, rigid-body destruction, a sparse grid solver for smoke and fire, FLIP and SPH liquids, and MPM for sand and snow.

Nine is a good headline. Sharing one node graph is the part that changes how you work. Blender's existing physics is a set of unrelated systems: Mantaflow on the CPU for smoke and fire, cloth as a modifier, rigid bodies through Bullet in a scene-level world, particles somewhere else again. Each has its own cache, its own bake button, and no way to see the others. A flag that reacts to your smoke sim is not something you can build, because the two never share a step.

The detail I keep coming back to is the bake. A finished solve writes out to USD or OpenVDB, which means the simulation leaves as data and your render nodes never need the add-on installed. That is the step most Blender add-ons skip, and skipping it is why so many of them are brilliant on one workstation and unusable on a farm. You only design around that if you have been burned by not having it.

The cost is vendor lock. CUDA only, driver 550 or newer, roughly RTX 30 and up, Windows and Linux, Blender 5.2 or later. Every Mac artist and everyone on AMD is outside it — on a platform whose whole appeal is that it runs on what you already own. $99 for one artist, $199 for a team of five, $999 for a facility. There is a free demo, though reports disagree on whether it will let you bake out at all.

Worth your evening if you have the right card. Worth knowing about either way.

#b3d #vfx #simulation

## X

Flo-Dynamics shipped for Blender on 1 December: nine GPU solvers behind one node graph, from Stx VFX, built in-house at Rebel Unit first.

The export list is what sold me, and it is one line long.

A finished solve bakes to USD or OpenVDB. The sim leaves as data, so no render node needs the add-on installed.

That is where most Blender physics add-ons stop — brilliant on one workstation, unusable the moment a farm picks up frame 840.

The solvers: XPBD cloth, soft bodies, particles and particle fluids. Rigid-body destruction. Sparse grid smoke and fire. FLIP and SPH liquids. MPM sand and snow.

MPM is the one Blender artists have never had without leaving Blender.

Sharing a graph is what the count is for. Mantaflow, cloth, Bullet rigid bodies and particles are four unrelated systems in Blender, each with its own cache and no sight of the others.

You cannot sim a flag that reacts to your smoke. There is no shared step to do it in.

The solve runs on the GPU in its own process, so Blender stays responsive while it cooks. Bake a Mantaflow domain of any size and you know why that matters. A solve you can supervise beats a solve you wait out.

The bill: CUDA only, driver 550+, around RTX 30 and newer, Windows and Linux, Blender 5.2 or later. $99 solo, $199 for five, $999 a facility.

Mac and AMD artists are shut out of it entirely, which is a strange place for a Blender tool to land.
