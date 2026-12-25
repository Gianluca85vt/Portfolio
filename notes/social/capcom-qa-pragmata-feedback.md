## LinkedIn

Pragmata's producer, Naoto Oyama, handed early builds to Capcom's internal QA department and got back a verdict rather than a bug list: give back the development time you used. Testers called it not fun at all. Internal feedback reported earlier this year went further, calling the developers incompetent at level design. Cancellation was on the table. The game shipped in April and Capcom now cites that department as the reason its recent releases have mostly landed.

The structural detail is the one worth copying. Capcom's quality control is staff, not a vendor, and its own corporate material describes testers sitting with development teams and doing tuning spot checks on request. Most of the industry buys QA per head, per month, on contracts measured in weeks. Someone ten weeks into a contract does not tell a producer the level design is incompetent. Someone on staff, known to the team, will.

From the art side this matters more than it looks. Every other discipline has an automated net. Code has unit tests. Builds have smoke tests. Assets have validators for polycount, naming, missing textures. None of them catch art bugs. A material that compiles clean and reads wrong under the level's key light passes every check in the pipeline. An LOD that pops on exactly one camera path passes. Collision that holds everywhere except the ledge players walk passes. Nobody has written a test for "the fog in this room is too thick" and nobody is going to.

So the only instrument for that class of defect is a person in the build, paying attention, with enough standing to be believed. That is a budget line that looks like waste until the week it isn't — and it is the line that gets cut first, everywhere, every round.

Capcom's last half-year was 36.86 million units with 87 percent from the back catalogue. A catalogue only earns like that if the games still work.

#gamedev #qa #technicalart

## X

Capcom's internal QA handed Pragmata's producer a verdict, not a bug list: "give back the development time you used." Testers said it wasn't fun at all. The game shipped in April. Capcom now calls that department the reason its releases land.

The part worth copying is structural. Capcom's QA is staff, sitting with dev teams, doing tuning spot checks on request. Most of the industry rents QA per head per month on ten-week contracts.

Someone ten weeks into a contract does not tell a producer the level design is incompetent. Someone on staff, whose name the team knows, will. Pragmata's internal notes did exactly that earlier this year.

Why this matters to artists: every other discipline has an automated net. Unit tests, smoke tests, asset validators for polycount and naming and missing textures. None of them catch art bugs.

A material that compiles clean and reads wrong under the key light passes every validator. An LOD that pops on one camera path passes. Collision that holds everywhere except the ledge players walk passes. [image: shot-02.jpg]

Nobody has written a test for "the fog in this room is too thick." The only instrument is a person in the build with enough standing to be believed — which is the cheapest department in the building and the first one cut.
