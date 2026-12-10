## LinkedIn

Google's Nano Banana 3 will pull a finished image apart into editable layers. Before anyone puts that in a pipeline, it is worth being clear about what is in those layers.

Separating a picture is two jobs. Deciding where the cup ends and the table begins is segmentation, and image models have been good at that for years. The hard job is what sits behind the cup. Lift an object onto its own layer and something has to fill the hole it leaves — and nobody ever photographed that. The model paints it.

So the background layer you get back is part recovered image, part fresh generation. In a PSD somebody built, the pixels under the cup exist because an artist drew them or because the photographer shot the empty table first. The layers were always separate. A decomposed stack is a reconstruction of a separation that never happened. Slide that cup three inches and what appears is the model's opinion of the tablecloth.

The SVG export has the same shape. A diffusion model holds pixels, not paths, so an SVG out of it has been traced. Anyone who has cleaned up an auto-traced logo knows the question is not whether it looks right — it is the node count, and whether you got strokes or stacked filled shapes. If it is filled shapes, line weight is no longer a number you can type. It is geometry, and making a line thicker means redrawing it.

None of which makes the release uninteresting. It is the first image model pitched squarely at the editing half of the job, which is the half that gets paid for, and the hex-value constraint could kill a whole correction pass if it holds.

It is a tool for things you will throw away: concepting, a variant for a client call, reference you intend to redraw. Not a handoff format. A layer stack full of regions nobody authored is something you use and discard, not something you build on.

#AI #3D #gamedev

## X

Google's Nano Banana 3 decomposes a flat image into editable layers. Worth knowing what is in those layers before you trust one.

Separating a picture is two jobs, and only one of them is hard.

Deciding where the cup ends and the table begins is segmentation. Image models have been good at that for years.

The hard job is what is behind the cup. Lift it onto its own layer and something has to fill the hole. Nobody photographed that. The model paints it.

In a PSD somebody built, the pixels under the cup exist because an artist drew them, or the photographer shot the empty table first. The layers were always separate.

A decomposed stack reconstructs a separation that never happened.

The SVG export has the same shape. A diffusion model holds pixels, not paths, so the SVG is a trace. The question is never whether it looks right. It is the node count.

And whether you got strokes or stacked filled shapes. If it is filled shapes, line weight is geometry, not a value. Thicker line means redraw.

Still the first image model aimed at the editing half of the job, which is the half that pays. Good for concepts and client variants. Not a handoff format yet.
