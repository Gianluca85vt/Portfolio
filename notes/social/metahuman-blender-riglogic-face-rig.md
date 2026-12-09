## LinkedIn

For four years, getting a MetaHuman into Blender meant accepting a compromise. The mesh travelled fine. The performance never did.

The reason is architectural. A MetaHuman face is two things: a DNA file holding that head's calibration, and RigLogic, the solver that turns the face board into joint transforms, blendshape weights and the animated-map weights that drive the wrinkle masks, fresh every frame. FBX carries the result of a frame. It cannot carry the thing that computes frames. So every tutorial ended the same way: bake a blendshape set, rebuild a board by hand, animate a character that is not the one shipping.

Epic has now put both halves on GitHub as OpenRigLogic, under MIT. The DNA library and RigLogic itself, C++ with Python bindings, with the 5.8 branch marked production-ready.

Poly Hammer's Character DNA core edition is now free and GPL-licensed, and on 30 November a new one appeared: MetaHuman for Blender, GPL-3.0-or-later, independent, no Epic affiliation. Character assembler, the full face board driven by live RigLogic, an expression editor that writes a new DNA file out, groom export, and a path back into Unreal. Blender 4.2 or newer.

One property makes all of it worth having: the same code evaluating the same DNA at both ends. With a baked approximation, an animator works against a face that is close to the shipping face, and close is where the schedule dies — the smile reads differently in engine, one eyelid pose in forty interpenetrates, and someone finds out why in the week before delivery. An identical solver deletes that category of problem.

Two caveats, from reading the documentation rather than shipping with it. The round trip is a file hand-off, so the character is reassembled rather than linked. And grooms are authored in Blender, previewed in Cycles, and rendered by Unreal's strand renderer — you are judging a look the target will not reproduce.

The licence is murkier than the code. Whether you may render a MetaHuman outside Unreal depends on which Epic page you read, and the two readings conflict. Get it in writing before you bill anyone.

#b3d #UnrealEngine #gamedev

## X

Epic put RigLogic on GitHub under MIT. Which is why, four years in, a MetaHuman face board now runs live inside Blender instead of as a baked approximation.

The architecture is why this took so long. A MetaHuman face = a DNA file (that head's calibration) + RigLogic (the solver). The board you touch feeds a much larger raw control set; RigLogic turns it into joints, blendshapes and animated-map weights every frame.

FBX carries the result of a frame. It cannot carry the thing that computes frames. So the mesh always exported fine and the performance never did. Bake a blendshape set, rebuild a board by hand, animate a character that isn't the shipping one.

OpenRigLogic ships both halves: the DNA read/write library and RigLogic itself. C++ with Python bindings. `main` is experimental, `5.8` is marked production-ready. Sample assets and the Faceboard Control Rig come from Fab separately.
[image: shot-01.jpg]

New add-on as of 30 Nov: MetaHuman for Blender, GPL-3.0-or-later, independent, no Epic affiliation. Character assembler, live face board, an expression editor that writes a new DNA out, groom export, export back to UE. Blender 4.2+, Creator export needs UE 5.6+.

Why it matters: identical solver, identical DNA, both ends. Baked approximations get you close, and close is where the schedule dies. Caveats: the round trip is files not a link, and whether you may render a MetaHuman outside Unreal depends on which Epic page you read.
