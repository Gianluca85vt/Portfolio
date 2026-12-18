## LinkedIn

Epic's COO said this week that a small team with enough AI agents could put together a GTA-scale game in three to four months, and that people would mainly be needed to validate whether it is fun. Tim Sweeney backed him. Most of the response has been about respect for Rockstar's team, which is fair, but the word in the claim that interests me is "decomposable".

Decomposition is what a game looks like from outside. Traffic routing, pedestrian schedules, a second playable protagonist, interior density, a morality counter. Written down that is a list, and a list parallelises beautifully.

From inside a build it is one world state, and every item on the list writes into it.

Smallest example I can give from the art side. Modelling and texturing a street prop is the quick bit. It is done when it also has a collision mesh that does not catch a player sprinting past, an LOD chain whose swap point sits outside the distance the camera actually travels on that street, a navmesh cut that still lets a pedestrian use the pavement, and a lighting response that agrees with the building next door at nine in the morning and at nine at night. Four of those five jobs are about the prop's relationship to things it did not ship with. None of them show up in a render. All of them are where the weeks go.

"Validation of fun" puts taste at the end, after the machine has produced something coherent. Taste is applied a few hundred times a week by people whose titles do not say director, and it decides what gets built at all.

Epic is not arguing this from a distance — it delayed its Marvel and Star Wars shooter in October and told that team to build with AI. That project will produce real evidence. Three to four months is a number with no project behind it.

#gamedev #3dart #unrealengine

## X

Epic's COO: a small team with enough AI agents could build a GTA-scale game in 3-4 months, with people left to "validate fun". Sweeney replied "It's true!". The word doing the work in that claim is "decomposable", and it's the one that's wrong.

Decomposition is what a game looks like from outside. Traffic routing, pedestrian schedules, a second playable protagonist, interior density, a morality counter. Written down it's a list, and a list parallelises beautifully.

From inside a build it's one world state, and every item on that list writes into it. The cost is in the writing, not the authoring of any single feature.

Art-side example. Modelling a street prop is the quick bit. It's done when it has collision that doesn't catch a sprint, an LOD swap outside the distance the camera travels, a navmesh cut a pedestrian can use, and lighting that agrees with the building next door.

Four of those five jobs are about the prop's relationship to things it didn't ship with. None show up in a render. All of them are where the weeks go. That gap, between asset-complete and shippable, is what the months claim assumes has closed.

"Validation of fun" also puts taste at the end. On a real build taste is applied a few hundred times a week, by people whose titles don't say director, and it decides what gets built at all.
