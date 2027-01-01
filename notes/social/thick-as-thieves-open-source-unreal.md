## LinkedIn

OtherSide Entertainment has put Thick as Thieves on GitHub under an MIT licence, with the studio's own art and audio under CC BY 4.0. That is an unusually generous way for a project to end, and it is worth reading the build instructions before calling it a revival.

The repository holds code. The content ships separately, and published figures for that download disagree by an order of magnitude — one report says over 250GB of development assets, another says a 27.5GB archive. Nobody outside the studio has reconciled them.

Then there is the engine. The game runs on a modified Unreal Engine 5.5.4, and Epic does not permit engine source in a public repo, so what OtherSide could publish is a diff against Epic's tree rather than the tree. Building it means an Epic-linked GitHub account, the UE source, Visual Studio 2022, and possibly your own Wwise licence, since audio middleware is licensed per company and per project.

For anyone who builds levels, the interesting gap is between the code and the design. An immersive sim is not expressed in its classes. It lives in the maps: where the nav mesh narrows so a patrol has to commit, which surfaces carry which footstep material, how occlusion volumes are cut so you hear a conversation through a wall without locating it. Those decisions are authored by hand over months, and they sit in the content download rather than in the repo.

The other cost nobody is mentioning: stripping third-party material out of an Unreal project leaves broken references, not neat holes. Materials lose textures, redirectors resolve to nothing, meshes open grey. Whoever forks this spends their first fortnight in the Output Log.

Looking Glass shipped DromEd with Thief Gold in 1999 because fans asked, and hundreds of fan missions followed. This is aiming at the same outcome with a much higher bar to entry. Somebody should mirror that content archive while it is still there.

#gamedev #unrealengine #leveldesign

## X

OtherSide has open-sourced Thick as Thieves. MIT on the code, CC BY 4.0 on the studio's own assets, trademark excluded. You can build it. You cannot call it that.

The repo is code only. Content is a separate download, and published sizes disagree badly: one report says 250GB+ of dev assets, another says a 27.5GB archive. Those are very different objects and nobody outside the studio has said which.

The engine is the real gate. Thick as Thieves runs on a modified UE 5.5.4, and Epic forbids redistributing engine source publicly — so you get OtherSide's diff, not the tree. Epic-linked GitHub account, UE source, VS2022, maybe your own Wwise licence.

A patched engine is a permanent tax. Every time Epic ships 5.6, 5.7, 5.8, someone carries those changes forward by hand and works out which still apply. Fan forks die of this long after the enthusiasm does.

For level people: an immersive sim isn't in its C++. It's in the nav mesh pinch points, the footstep materials, the occlusion volumes cut so you hear a guard through a wall without placing him. All of that is in the content, not the repo.

And pulling third-party assets out of a UE project breaks references downstream — grey meshes, dead redirectors, materials with no textures. First fortnight goes on the Output Log, not on levels. Mirror that content archive while it's up.
