## LinkedIn

Star Wars: Galactic Racer has been described all year as the work of a core team of about 75 people. Aftermath sat down and counted the credits: roughly 1,100 professional roles.

Both numbers are accurate, and the gap between them is the most useful production document to come out of 2026.

Matt Webster at Fuse Games has been unusually open about how the work was split. Three tiers, sorted by distance from the core team. Outsourcing at the far edge — specific assets built to a brief. External development in the middle, where a whole self-contained feature goes to another studio; his example is the game's photo mode. Co-development closest in, partners who sit in the stand-ups and work the same board.

What interests me as a technical artist is the test that decides which tier a piece of work lands in: how coupled is it to everything else?

Photo mode is close to the perfect thing to send away. It reads the camera, the renderer and whatever is in the scene, and it hands nothing back that another system depends on. Worst case, you ship a broken mode and the game underneath is untouched.

Now try the same with a race track. Handling tuning, collision, lighting, LOD budgets, the AI racing line, the streaming plan, and an art pass that has to agree with five other planets about what rock looks like. Every one of those touches something somebody else owns. You cannot write that brief, because half of it is decisions nobody has made yet.

Unreal is doing quiet work in the background — plugin boundaries, asset conventions, a budget in milliseconds give a partner a vocabulary, so their work arrives as content to drop in rather than a merge to fight.

The part nobody costs properly: every asset coming back needs senior eyes in-house, and those are the same people doing the work that could not be sent out. That review layer is where distributed productions quietly fail.

#gamedev #technicalart #production

## X

Star Wars: Galactic Racer shipped with a core team of about 75 people and roughly 1,100 names in the credits. Both figures are true. The space between them is a production model worth reading.

Fuse Games calls it distributed development. Three tiers by distance from the core: outsourcing (assets to a brief), external dev (a whole self-contained feature), co-dev (partners in your stand-ups and your Slack).

The test for which tier gets a piece of work is coupling. Photo mode reads the camera, the renderer and the scene, and gives nothing back that anything else depends on. Ship it broken and the game underneath is unchanged. Ideal thing to send away.

A race track is the opposite. Handling, collision, lighting, LODs, the AI racing line, streaming, plus an art pass that has to agree with five other planets about rock. You can't write that brief — half of it is decisions nobody has made yet.

Unreal is the contract. Plugin boundaries, asset conventions, a budget in ms: the partner's work arrives as content to drop in, not a merge to fight. Integration is where these productions usually bleed.

The cost nobody puts on the org chart: every inbound asset needs senior eyes in-house, and those are the same people doing the work that couldn't leave. Thin that layer and your canyons start looking interchangeable at speed.
