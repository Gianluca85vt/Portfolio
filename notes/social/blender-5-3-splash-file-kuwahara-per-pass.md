## LinkedIn

Blender Studio published the 5.3 splash screen as the actual production file, CC-BY, and the thing worth opening it for is the compositing graph.

One sentence in their write-up explains the whole painterly look: the scene is split into render passes, and each pass gets its own Kuwahara filter.

If you have tried the painted-render thing in Blender, you have probably done what I would have done first — drop a Kuwahara node on the finished frame and look at the result. It flattens nicely in the middle of objects. Then you check a silhouette and the filter is averaging foreground and background into the same daub, because the sampling window has no idea which surface it is sitting on. Character edges get eaten. Fine groom dissolves into the wall behind it. Thin foliage turns to mush. You end up with a frame that looks painted exactly where nobody is looking.

Filtering per pass fixes it structurally. Each filter's window stays inside one layer, brush texture builds up inside the character and inside the plants and inside the set, and the boundaries between them stay as sharp as their alpha. Composite after. You get the brushwork and you keep the drawing.

The rest of the file is generous too. The gouache shader is a node group with strength, scale and axis rotation exposed, plus random scratches, sprinkles and blobs — nobody builds sliders like that for one frame, you build them when four artists need the same look on different sets. The character fuzziness is Geometry Nodes, hedgehog fur included. The shadows come from brushstroke geometry rather than a post effect, which is the trick Simon Thommes' brushstroke tools have been doing since Project Gold.

OVERGROWN is still short of the subscribers it needs to be financed. The film is what is being funded; the pipeline is being given away. I do not know yet whether that pays for a feature, but as a way to teach a craft it is hard to beat.

#b3d #vfx #3dart

## X

Blender Studio put the 5.3 splash screen out as a 321MB production file under CC-BY. One sentence in the write-up explains the whole painterly look: the scene is split into render passes, and each pass gets its own Kuwahara filter.

[image: shot-01.jpg]

Why that matters. Kuwahara walks the image, splits the neighbourhood into quadrants, measures variance, takes the mean colour of the flattest one. Flat areas flatten, edges survive, output breaks into daubs. It has been a compositor node since Blender 4.0.

Run it on a finished beauty frame and the sampling window does not know what surface it is on. Around a silhouette it averages foreground and background into one daub. Character edges get eaten, fine groom dissolves into the wall, thin foliage turns to mush.

Per pass, each filter's window stays inside one layer. Brush texture builds up inside the character, inside the plants, inside the set. Boundaries stay as sharp as their alpha. Composite after: you get the brushwork and keep the drawing.

Elsewhere in the file: the gouache shader exposes strength, scale and axis rotation plus random scratches, sprinkles and blobs. Fuzziness is Geometry Nodes, hedgehog fur included. Shadows come from brushstroke geometry, not a post effect.

Studios publish frames. Sometimes a breakdown. A 321MB production scene under a licence that lets you ship what you make from it is a different category of thing — and OVERGROWN is still short of the subscribers it needs to get made.
