## LinkedIn

Skyblivion has a landscaping department. That is the detail I keep coming back to after the release date landed: 20 March 2027, free, fifteen years after a group of volunteers started rebuilding The Elder Scrolls IV inside Skyrim's engine.

The project lead's boast is that nothing in it is procedurally generated. Every flower, shrub, stone, mudcrab and bandit was put where it is by a person.

If you have spent an afternoon in the Creation Kit you know the shape of that sentence. The world is a grid of cells. You open one, drag objects in from a list, nudge until the rock sits on the ground instead of through it, bake the distant LOD for that cell, draw the navmesh so the bandit can path around the rock you just moved. Then you open the next cell. Cyrodiil is about forty square kilometres of that.

No modern pipeline would sign this off, and the reasons are good ones. Scatter tooling exists because placement is the most repetitive task in environment art and the one most amenable to rules — slope under fifteen degrees gets grass, above it gets scree, two-metre exclusion around anything collidable, forty square kilometres populated before lunch. Unreal, Unity, Houdini and Blender all ship a version of it, and most open worlds you have played are largely that with artists going back over the parts the camera lingers on.

What rules cannot give you is a landmark. A generator distributes; it does not compose. It will drop a boulder in a gorgeous spot and then drop nine more around it until none of them mean anything, because meaning comes from somebody deciding this rock is the one you navigate by, then clearing space so the decision survives.

Skyblivion did the fixing pass first and never stopped. Fifteen years is what that schedule costs, and a volunteer team is the only kind that can absorb it, because nobody is invoicing the hours.

Launch is base game only — Shivering Isles is still ahead of them.

#gamedev #environmentart #3dart

## X

Skyblivion is dated: 20 March 2027, free, fifteen years after it started. The project lead's line is that nothing in it is procedurally generated — every flower, shrub, stone, mudcrab and bandit placed by a person.

What hand placement means in the Creation Kit: open a cell, drag objects in from a list, nudge until the rock sits on the ground rather than through it, bake that cell's distant LOD, draw the navmesh so the bandit paths around it. Next cell. Cyrodiil is ~40 km².

No studio would sign this off. Scatter tooling exists because placement is the most repetitive job in environment art and the most rule-friendly. Slope under 15° gets grass, above gets scree, 2m exclusion around collidables. Forty square kilometres before lunch.

What rules can't give you is a landmark. A generator distributes; it does not compose. It'll drop a boulder somewhere gorgeous, then nine more around it until none of them mean anything. A person decides which rock you navigate by, then clears space so the decision survives.

One clarification on the boast: grass in Skyrim comes off the ground texture, engine-grown, density in an ini. "Every flower and shrub" means static flora — harvestable, collidable, individually placed. Which was always the expensive set.

Fifteen years, and the schedule is the whole point: the slow version of environment art now only survives where nobody is billing for the hours. Launch is base game, no Shivering Isles.
