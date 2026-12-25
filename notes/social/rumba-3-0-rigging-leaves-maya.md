## LinkedIn

For six years the sentence that defined Rumba was about Maya. You rigged the character in Maya, exported it through mtorba, and animated it in Rumba because the playback was fast and the graph editor did not fight you. A second seat in somebody else's pipeline.

Rumba 3.0 changes that. Mercenaries Engineering has brought a modular procedural rigging framework into the animation workspace itself, so the rig is built where it is used. Visual node editor, a node library in the existing Library panel, layered reference editing with its own viewer, rig templates, vertex-level selection for sculpting.

The reason this matters is not the rigging. It is the round trip.

Picture the thing that happens on every show. An animator is forty shots deep, finds a shoulder control that collapses past a certain rotation, files it. The fix itself takes ten minutes. Getting it back into the work takes a day: open the rig in Maya, change the node, re-export through mtorba, then every scene referencing that character picks up a new version and every key already sitting on the old controls has to survive the swap. When a control's name or hierarchy moved, it does not survive, and somebody re-keys animation that already looked right.

Put the rig graph in the same scene as the animation and that loop closes. That is the whole argument, and it is a good one.

The Unreal side is smaller than the headline. There is a Live Link, labelled beta, plus a Geometry Cache path — but what crosses is baked deformed meshes, not controls. Fine for layout, lighting and cinematics. Not a rig you can pose on the far side. Compare Epic putting RigLogic on GitHub under MIT, where the solver itself runs in the host application.

And mtorba keeps expanding: more Maya nodes covered, including maths operations, colour correction, skinning and curves. Maya is being made optional rather than replaced. For a studio with thirty rigged characters it was never going to be anything else.

Windows and Linux. No macOS, which is the normal shape of a farm and will surprise nobody.

#b3d #vfx #rigging

## X

Rumba's whole identity for six years: you rig in Maya, export through mtorba, animate in Rumba because the playback is fast. A second seat in someone else's pipeline. Rumba 3.0 puts the rigging framework inside the animation app.

What 3.0 adds: a visual node editor, a node library folded into the existing Library panel, layered reference editing with its own viewer, rig templates and examples, vertex-level selection for sculpting. Procedural rigging where the animators already sit.

The cost of a rig living in another application was never the rigging. It's the round trip: fix the shoulder control in Maya, re-export, re-sync every shot that references the character, and hope keys on the old controls survive the hierarchy change.

The Unreal Live Link is beta and one-way. It writes a Geometry Cache — deformed meshes, baked controller animation, shot-specific deformation. The engine gets frames, not controls. Good review path, not an authoring one.

mtorba is still being extended with more Maya node coverage: maths, colour correction, skinning, curves. Reads less like replacing Maya and more like making it optional, which is the only offer a studio with a deep asset library can take.

A rigging framework with no rigs is a blank node graph, so Mercenaries has partnered with rigger Ramon Arango to sell M-rigs through his Gumroad. Windows and Linux only. Available now.
