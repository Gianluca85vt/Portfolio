## LinkedIn

A fan renderer for Final Fantasy VI went up on 26 December, and the part worth
studying is not the lighting. It is how the sets get built.

The project, by a developer called saieno, does not replace the game. An SNES
emulator core named LakeSnes runs the original 1994 ROM underneath, and the
1994 code still handles movement, dialogue and battles. Only the picture is
new. Press F1 and you are looking at the SNES again, mid-scene, with nothing
reloading.

The geometry comes from two methods, and they split along the line any
production would recognise. Town environments are sorted by tile identity —
roofs, walls, ground and props each recognised as a class, then handed to
shared builders that construct every staircase, railing, fence and tree in the
game from one set of rules. That is a kit. It is how several hundred rooms stop
being several hundred modelling tasks.

Then the locations where a kit will not do were surveyed individually. The
Serpent Trench was built from seabed heights. Factory interiors were rebuilt
from floor plans. Cave chambers came from measured floor and wall heights. Kit
the repeatable, hand-build the hero — arrived at by one person over eight
years, because it is what the work demands at that scale.

The detail I keep thinking about is the failure mode. Full support exists for
exactly one ROM revision; everything else is partial, and partial means
unrecognised scenes fall back to the original SNES picture. The development log
records a case where a ROM check found two possible matches and the renderer
declined to choose.

A system that falls back is telling you where its knowledge ends. An upscaler
never does that. It returns a confident frame every time, including the ones
where it has guessed wrong about what a thing was. This one draws the town, or
it draws the town's pixels, and you can always see which you got.

Eight years of evenings, OpenGL 4.5, tested on integrated graphics.

#b3d #gamedev #environmentart

## X

Final Fantasy VI HD-2D shipped on 26 December. It doesn't replace the game — an
SNES emulator core runs the original ROM underneath and still handles movement,
dialogue and battles. Only the picture is new.

Press F1 and you're back on the SNES mid-scene. Nothing reloads, because the
1994 code never stopped running. The renderer is a layer on top, not a port.

How the sets get built: town geometry is sorted by tile identity. Roofs, walls,
ground, props — each recognised as a class, then handed to shared builders that
make every staircase, railing, fence and tree from one set of rules. A kit.

Where a kit won't do, the author surveyed by hand. Serpent Trench from seabed
heights. Factory rooms from floor plans. Cave chambers from measured floor and
wall heights. Kit the repeatable, hand-build the hero.

The failure mode is the good bit. Full support covers one ROM revision; the
rest is partial, and unrecognised scenes fall back to the SNES picture. The log
even records a ROM check with two matches where it declined to guess.

An upscaler never declines. It returns a confident frame for everything,
including what it misread. This draws the town or the town's pixels, and you
can see which. Eight years, one author, OpenGL 4.5, tested on integrated
graphics.
