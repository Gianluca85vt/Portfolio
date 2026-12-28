---
title: "Library of Alexandria: 154 KB code, 1.9 MB page"
date: 2026-12-28
category: 3D
excerpt: Sunfield's walkable 48 BC Alexandria builds every column at page load from 154 KB of Three.js. What that number counts, and what it leaves out.
cover: /img/blog/library-of-alexandria-154kb-runtime/shot-01.jpg
sources:
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/12/26/rendering-a-240-frame-1080p-blender-5-2-cycles-flythrough-of-the-library-of-alexandria/
  - outlet: TechNewsReel
    url: https://technewsreel.com/software-and-development/developer-reconstructs-great-library-of-alexandria-in-154-kb-of-procedural-code
artistView:
  take: "Generating fluted Corinthian columns from code at page load is the right call for a scene this size, because the alternative is shipping forty megabytes of near-identical capitals. The cost shows up where it always does: the repetition is perfect, and perfect repetition is the one thing ancient masonry never had."
  works:
    - "Pipeline: the geometry is a function, so the whole archive fits in three JS modules and the build step is the page load. That is the correct trade for a scene nobody needs to edit by hand."
    - "Scope: columns, coffered vault bays, archive cubbies, scroll racks, an armillary ring and the Pharos through the window, all from the same generator. Reusing one profile sweep across six kinds of object is how you get that much for that little."
  misses:
    - "Art direction: in the stills, every bay matches every other bay. Variation is what sells a hand-built interior, and a generator gives you none unless you spend code asking for it."
    - "Reference: reviewers in the thread read it as an interpretation rather than a reconstruction, and that reading is fair — the Mouseion's plan is not known well enough to model it. A consistent scene looks authoritative whether or not it is."
draft: true
---

Open a Corinthian column in a viewport and look at what it costs. The fluting
alone is twenty-four channels swept the height of the shaft. The capital is two
tiers of acanthus leaves and four volutes, and if you want it to read at any
distance you are carrying tens of thousands of triangles before the base. Now
put ninety of them in a hall. Save the file.

That file is big, and it is big in the most boring way possible: it is the same
column, written out ninety times, because the format on disk has no way of
saying *column* — only vertices.

A developer going by Sunfield has been working the other side of that trade. The
project is a walkable Library of Alexandria as it stood in 48 BC, running in a
browser, and the number attached to it is 154 KB. Every fluted column, every
coffered vault bay, the archive cubbies, the scroll racks, the bronze armillary
ring and the Pharos visible out past the harbour portico — none of it is a mesh
that was downloaded. It is generated in JavaScript when the page opens. Three
modules: a world builder, a PBR shader set, and the scrolls archive. Six scrolls
you can read, a time-of-day switch, and a scholar at a desk.

## What the 154 KB is counting

<figure>
  <img src="/img/blog/library-of-alexandria-154kb-runtime/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>O. Von Corven, 19th century, public domain via Wikimedia Commons</figcaption>
</figure>

The number drew an argument within hours of being posted, and the argument is
the useful part. The 154 KB is Sunfield's own code. It does not include Three.js,
which is what interprets that code into a scene, and Three.js is not small. Load
the page and the browser pulls roughly 1.9 MB.

Both figures are accurate. They are measuring different objects. One is the
recipe and one is the kitchen, and anyone who has shipped a procedural tool has
had this conversation with a producer.

A Blender file that is nothing but Geometry Nodes weighs a few hundred kilobytes
and will not open without four hundred megabytes of Blender. A Houdini digital
asset is a text file; it needs Houdini, and Houdini needs a licence server. Your
UE5 project's procedural foliage is a handful of parameters sitting on top of an
engine binary you measure in gigabytes. Procedural generation is a compression
scheme in which you never ship the decompressor, because you assume the
decompressor is already installed. On the web that assumption is almost true,
which is why the web is where this trick looks most impressive.

It is the same accounting that makes [a rigid-body cache store as transforms
instead of geometry](/blog/zibragds-1-0-houdini-unreal-no-export/) — four
hundred chunks of concrete across three hundred frames are four hundred meshes
and a pile of matrices, not a hundred and twenty thousand meshes, and the only
thing standing between those two descriptions is a format willing to say so.

## The part a generator cannot give you

Look at the stills and the limit arrives quickly. Every bay is the same bay.
Every column is the same column at the same scale with the same fluting phase,
and ancient masonry was never like that — stones settle, carvers differ, one
capital gets recut in a later century and reads wrong next to its neighbours.
That irregularity is most of what makes a hand-built interior feel like a place.
A generator hands you none of it for free. You buy variation back one noise
function at a time, and every one of them is code you write, debug and tune.

Which is the honest reason [Downtown Generator places buildings somebody
modelled](/blog/downtown-generator-procedural-city-blender/) rather than growing
them from sliders. Laying out a city block is a solved problem. Making a facade
worth looking at is not, and the add-on sensibly declines to try. Alexandria goes
the harder way, generating architecture from nothing, and pays for it in sameness.
For a scene whose job is to be walked through once, in a browser tab, that is a
reasonable bill.

## Ten seconds of Cycles for $1.31

There is a rendered companion to the interactive scene: 240 frames at 1080p24,
through Cycles in Blender 5.2. Sunfield published the cost, which is the detail
worth keeping. 3,272 GPU-seconds, $1.31.

Run the division. Thirteen and a half seconds a frame, and a GPU rate of about
$1.44 an hour. Ten seconds of path-traced film, finished, for less than a
coffee.

I remember when ten seconds of that was a weekend and a room that got warm. The
scene helps — procedural geometry is instanced geometry, instanced geometry fits
in VRAM, and a path tracer that never swaps to system memory is a path tracer
running at its advertised speed. But the rate is the thing. Rendering stopped
being the expensive part of small projects a while ago, quietly, and the budget
moved to the three hours Sunfield spent scripting the camera and dialling the
lighting. That is where it sits for most of us now.

The historical question is the one I cannot answer and neither can the project.
Nobody knows the Mouseion's plan. What survives is a handful of descriptions and
a great deal of later romance, which is why the nineteenth-century engraving
everyone uses to illustrate it was itself invented. A procedural reconstruction
inherits that problem and adds one of its own, because consistency reads as
authority. Ninety identical columns look like somebody measured them.
