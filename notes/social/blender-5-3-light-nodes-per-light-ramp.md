## LinkedIn

For years, building a toon shader in EEVEE meant letting Blender finish the lighting and then overwriting the answer.

Shader to RGB takes everything the renderer computed for a pixel — every lamp, every shadow, the whole sum — and hands it back as a flat colour you can run through a ColorRamp. It works. It also flattens the thing you most want to control, because by the time that node sees the shading, the lights have already been added together.

One ramp. One threshold. Applied to the total.

So a character under a hard key, a soft fill and a coloured rim gets a single banding decision across all three. If you wanted the key to break into two hard tones while the rim stayed smooth, your options were to split the mesh, split the lights across view layers and rebuild them in the compositor, or give up on the renderer and paint the light into the texture.

Blender 5.3, released on 10 November 2026, moved that loop into the node tree.

Light Accumulation evaluates whatever you plug into it once for every light in the scene and sums the results. Light Info reports the colour, power and position of the light currently being shaded. Light Evaluation gives its diffuse and specular terms, direction and distance. Shadow Raycast returns that one light's shadow mask by itself — the part Shader to RGB could never isolate.

The ramp now lives inside the loop. You are describing what one lamp does to a surface, and Blender runs that description once per lamp.

The quieter change is the Attribute node's new Light mode, which reads a custom property off the lamp being evaluated. Tag a key with a hardness value of your own invention, tag a rim with another, and the shader picks them up as it loops. That makes stylisation a lighting decision that lives in the shot file, instead of a shading decision welded into a material shared by every character wearing it.

Two limits worth knowing before you build a character library on it. These nodes are EEVEE only — Cycles ignores them completely. And a graph that runs once per light scales with light count multiplied by graph complexity, with no published cost figures yet.

Stylised lighting in Blender was a compositing problem. It is a shading one now.

#b3d #RealTimeRendering #NPR

## X

Blender 5.3 shipped the thing NPR artists in EEVEE have wanted for years: a shader graph that runs once per light, instead of one ramp applied to the sum of all of them.

Shader to RGB flattens the lighting before you get to it. Every lamp, every shadow, added together, handed back as one colour. You remap the total. So a hard key and a soft rim share one banding threshold whether you like it or not.

The new Material Lighting nodes put the loop in the tree. Light Accumulation evaluates its inputs once per light and sums them. Light Info gives colour, power, position. Light Evaluation gives diffuse, specular, direction. Shadow Raycast gives one light's shadow mask.

The bigger deal is the Attribute node's new Light mode. It reads custom properties off the lamp being shaded, so stylisation parameters live on the light object. A lighter can art-direct a shot's shadow hardness without opening anyone's material.

Limits: EEVEE only, Cycles renders none of it, so a look built on these nodes is stranded in one renderer. And a per-light graph costs light count × graph complexity, with a Shadow Raycast per lamp on top. Nobody has published numbers.

Build the look on one lamp first and watch frame time as the rig fills up. Stylised lighting in Blender used to be a compositing problem. Now it is a shading one.
