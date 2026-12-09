## LinkedIn

Game Developer's Classic Tools Retrospective reached DromEd this week, with Marc
LeBlanc going back over the editor Looking Glass Studios built for the Dark
Engine and ShockEd, its System Shock 2 sibling. The engine shipped three games —
Thief: The Dark Project in 1998, System Shock 2 in 1999, Thief II in 2000 — and
the studio closed in 2000. Twenty-six years on, people are still authoring
levels in that editor.

The decision I keep coming back to is architectural. DromEd was built on top of
the Dark Engine rather than beside it, so a level designer worked inside the
shipping runtime. For Thief that was not a convenience, it was the only way the
game could be designed at all. The light gem on Garrett's HUD reads the actual
lighting at his feet, which turns a pool of shadow into a traversal route with a
value attached. Guards hear the surface you walk on, which makes a floor
material a difficulty setting. You cannot judge either from a wireframe or a
flat-shaded viewport — you have to stand in the lit space, in the engine, and
read the number the player will read.

Every tools group since has spent money reproducing that loop. Epic demonstrates
Play In Editor first when it shows Unreal to anyone, and the reason is the same
one Looking Glass had: cutting the export-and-bake round trip out of a
designer's day is the single largest quality-of-life win available.

The second decision was to hand the editor over. Fans asked after the first
game, and it went out with Thief Gold in 1999. The retail Thief II discs carried
a build that was already stale, so the community spent years passing round
updated binaries with instructions to patch the game to 1.18 first. Counts for
what came out of that range from 700-odd fan missions to over a thousand,
depending whose tally you use. More levels than the games it was built for,
either way.

Shipping a tool is not the end of shipping a tool. That part has not aged.

#gamedev #leveldesign #toolsdevelopment

## X

Game Developer's Classic Tools Retrospective just reached DromEd — the editor
Looking Glass built for the Dark Engine, with ShockEd as its System Shock 2
sibling. Studio closed in 2000. People are still building levels in it.

DromEd ran on top of the Dark Engine, not beside it. A level designer worked
inside the shipping runtime. In 1997 that was rare. In a lot of pipelines it
still is.

Why Thief needed it: the light gem reads real lighting at Garrett's feet, so
shadow is a traversal route with a number attached. Guards hear the surface you
walk on, so a floor material is a difficulty setting. Neither is judgeable from
a flat-shaded viewport.

That is the loop every tools team since has paid to rebuild. Play In Editor is
the first thing anyone demos about Unreal, for the same reason: killing the
export-and-bake round trip is the biggest win available to a designer's day.

Fans petitioned for the editor and it shipped with Thief Gold in 1999. The
Thief II discs carried an already-stale build, so the community passed round
updated binaries with a note to patch to 1.18 first. Shipping a tool is not the
end of shipping a tool.

Fan mission totals: 700-plus by one count, over a thousand by another, almost a
thousand per an old PC Gamer feature. Nobody agrees. All of them exceed the
games the editor was built for.
