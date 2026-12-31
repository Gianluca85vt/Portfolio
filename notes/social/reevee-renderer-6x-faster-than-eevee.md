## LinkedIn

A solo developer shipped a renderer on Christmas Eve that renders his Blender films 6.1x faster than EEVEE. The limitations list is what makes the number believable.

Chris Weiler released Reevee 0.1.0 on 24 December and three more versions by the 30th. It is written in Rust and Metal, it runs only on Macs with Apple chips, and it takes scenes out of Blender 5.2 through an add-on. On his own film — a house being built, 87 shots, 11,242 frames at 2560x1440, 16 samples a pixel, on an M3 Max — EEVEE took 4 hours 29 minutes and Reevee took 44.2 minutes. That is 1.43 seconds a frame against 0.24.

Then read what it does not do. No volumes, no hair, no subsurface scattering, no caustics, no displacement. No motion blur on anything except the camera. Point and spot lamps render invisible. Rooms come out 12 to 14% darker than a Cycles reference at three bounces, and the renderer works out which meshes are rooms by checking whether a camera is inside them or a face is glass.

Hair, skin and smoke are the three expensive things in character and effects work, and all three are gone. This is an architectural animation renderer, and Weiler makes animated films about houses going up. He wrote the renderer his own films need.

What I find genuinely rare is the documentation. Most vendors would file "a very bright edge thinner than a pixel behind glass can flicker as single bright dots" under known issues and move on. The README states it, names the flag that causes it, and tells you where the log line appears. Speed in rendering is nearly always bought by narrowing what the renderer has to be correct about. Reevee itemises the bill.

Four releases in seven days is not a cadence anyone sustains. It is what the first week looks like when the person writing the renderer is the person waiting on the frames.

MIT licensed, Apple silicon only, version 0.1.3.

#b3d #rendering #3dart

## X

A solo dev shipped a Blender renderer on Christmas Eve that beat EEVEE 6.1x on his own film. 87 shots, 11,242 frames at 1440p, 16spp, M3 Max: 4h 29m in EEVEE, 44.2 min in Reevee. 1.43s a frame down to 0.24s.

Reevee is written in Rust and Metal, Apple silicon only, macOS 15+, and takes scenes out of Blender 5.2 through an add-on. MIT licensed. Four releases between 24 and 30 December 2026, currently 0.1.3.

The limitations list is the document worth reading. No volumes, no hair, no subsurface, no caustics, no displacement. Motion blur on the camera only. Point and spot lamps render invisible where EEVEE and Cycles draw them as bright balls.

Hair, skin and smoke are the three expensive things in character and FX work and all three are gone. This is an architectural animation renderer. Weiler makes films about houses going up, so he wrote the renderer those films need.

My favourite entry: Reevee guesses which meshes are rooms. A closed mesh is lit inside only if a camera stands in it or a face is glass or single-sided. Everything else gets no interior light. The log names every mesh it treated as a room. [image: shot-01.jpg]

--tween 16 fully draws every 16th frame and fills the rest from neighbours. 10.3x. Weiler documents exactly where it breaks: soft shadows on moving objects, thin lines through two panes of glass. Experimental, off by default, and honest about it.
