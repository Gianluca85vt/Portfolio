## LinkedIn

Open a three-year-old project folder and look at the filenames. There is a
tree_final_v3.blend in there, and a tree_final_v3b.blend, and a
tree_final_USE-THIS.blend. Nobody is proud of this. Everybody does it.

That folder is the problem Alban Denoyel and Cédric Pinson have gone back to.
The two of them built Sketchfab, sold it to Epic Games, and have spent this
autumn launching lepoly — a browser-based asset manager for 3D files, open to
the public since 17 November. Pinson left Epic in February and started it on his
own; Denoyel joined as co-founder after. They are bootstrapping it.

The reason the folder names survive is worth saying out loud. Git is built on
text diffs, and a .blend or a .max is a binary blob. Point Git at a 400MB scene
and it stores 400MB; change one vertex, commit, and it stores another 400MB. LFS
moves that bill, it does not lower it. The industry answer is Perforce, and
Perforce assumes a server, a licence and somebody who knows what a workspace
mapping is. Freelancers do not run Perforce. Neither does a four-person team in
three time zones, which is most of the work being done in this field.

So lepoly's headline feature is version history with a comparison between
revisions, plus automatic decimation so the viewer survives a heavy file, batch
uploads, and a search that indexes models by how they look rather than by what
you called them at 7pm on a Friday. None of that demos well. All of it is the
part of the day that gets eaten.

What I keep coming back to is the choice of problem. Two people who could have
built another portfolio site with a nicer grid went after the layer where the
work actually rots — no screenshot, no trending page, no reason to go viral.
That is either a very good read of this industry or a very patient one.

One caveat in the write-up: the free tier caps uploads at 100MB, which a single
photogrammetry scan clears on its own.

#3D #pipeline #gamedev

## X

Sketchfab's founders sold the company to Epic, left, and came back to build the
unglamorous half: lepoly, a browser asset manager for 3D files with real version
history. Public since 17 Nov 2026.

Why this problem still exists in 2026: Git diffs text. A .blend is a binary
blob. Point Git at a 400MB scene and it stores 400MB. Change one vertex, commit,
store another 400MB. LFS relocates that bill without lowering it.

The industry answer is Perforce. Perforce assumes a server, a licence, and
someone who knows what a workspace mapping is. Freelancers don't run Perforce.
Nor does a 4-person team in 3 time zones — which is most of this field.

So you get tree_final_v3.blend, tree_final_v3b.blend, tree_final_USE-THIS.blend.
Not laziness. What's left when the tools don't fit.

You can't diff a mesh like a function. What you can do: render both revisions
from the same camera, and report the numbers that moved — tris, bounds, material
slots, UV sets, missing textures. Enough to answer "is this the one with the
fixed normals".

Also in there: auto-decimation on upload so the viewer stays usable, batch
upload, and visual search that finds the crate you modelled in March without you
remembering its filename. Free tier is 500MB storage / 100MB per file — under
one scan.
