## LinkedIn

A developer called Sunfield put a walkable Library of Alexandria in a browser, set in 48 BC, and the number attached to it is 154 KB. Within hours people were arguing about whether that number is honest. The argument is the interesting part, because every one of us has had it with a producer.

The 154 KB is his own JavaScript — three modules that generate the scene at page load. Fluted Corinthian columns, coffered vault bays, archive cubbies, scroll racks, a bronze armillary ring, the Pharos out past the harbour portico. Nothing is a downloaded mesh. It is all a function that runs when you open the tab.

What the 154 KB does not include is Three.js, which is what turns that code into geometry. Load the page and the browser pulls about 1.9 MB.

Both figures are accurate. They are measuring different objects: one is the recipe, one is the kitchen. A Blender file that is nothing but Geometry Nodes weighs a few hundred kilobytes and will not open without four hundred megabytes of Blender. A Houdini digital asset is a text file that needs a licence server behind it. Procedural generation is a compression scheme where you never ship the decompressor, because you assume it is already installed. On the web that assumption is almost true, which is why the trick looks best there.

The limit shows up in the stills. Every bay matches every other bay, every column has the same fluting phase, and real masonry never did. Stones settle. Carvers differ. That irregularity is most of what makes a hand-built interior feel like a place, and a generator gives you none of it until you write the noise function yourself.

There is also a Cycles companion: 240 frames at 1080p24 out of Blender 5.2, for 3,272 GPU-seconds and $1.31. Thirteen and a half seconds a frame. Ten seconds of path-traced film for less than a coffee — and the real cost of the piece was the three hours spent scripting the camera and lighting it.

#b3d #threejs #proceduralart

## X

A walkable Library of Alexandria, 48 BC, running in a browser from 154 KB of Three.js. Every fluted column, vault bay, scroll rack and the Pharos outside are generated in JS at page load. Not one of them is a downloaded mesh.

The 154 KB is the author's own code across three modules: a world builder, a PBR shader set, a scrolls archive. Six readable scrolls and a time-of-day switch on top.

What it doesn't count is Three.js, which interprets that code into geometry. The page itself pulls about 1.9 MB. Both numbers are true and they measure different things.

Procedural is a compression scheme where you never ship the decompressor. A Geometry Nodes .blend is a few hundred KB on top of 400 MB of Blender. An HDA is a text file on top of a licence server. The web just happens to have the runtime pre-installed.

The cost: every bay matches every other bay. Real masonry settles, carvers differ, one capital gets recut three centuries later. That irregularity is most of what sells a hand-built interior, and you buy it back one noise function at a time.

Cycles companion: 240 frames, 1080p24, Blender 5.2, 3,272 GPU-seconds, $1.31. 13.6s a frame at about $1.44/hr of GPU. The expensive part was the three hours scripting the camera.
[image: shot-01.jpg]
