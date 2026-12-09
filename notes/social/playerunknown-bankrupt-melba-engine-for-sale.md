## LinkedIn

A Dutch court declared PlayerUnknown Productions bankrupt on 18 August 2026. The industry found out on 5 December.

Four months. The filing sat in the Amsterdam district court register all autumn while everyone assumed Brendan Greene's studio had just gone quiet, and it surfaced last weekend when 80 Level and GamesBeat went looking at the paperwork. Around 25 full-time staff, per the reporting.

The structural part is what every studio building its own technology should look at honestly.

Greene announced a three-step plan in December 2024. Prologue: Go Wayback! first, a lo-fi survival game. Then Preface: Undiscovered World, a free demo of an Earth-scale planet. Then Artemis, the persistent planetary world it was all for.

Prologue was built on Unreal Engine 5. Melba, the in-house world generator, ran Preface. So the product that had to pay wages and the technology those wages were building were two different codebases, developed in parallel, by one team of 25.

That is a tax you pay daily. Two build systems, two asset formats, two sets of debugging. Greene had a defensible reason for it — Unreal got a shippable game out years before a bespoke engine could — and it still meant double the engineering surface on a single studio's revenue.

Prologue stopped development in June 2026 and went free on Steam. The bankruptcy followed in August.

The trustee is now reportedly exploring a sale of the Melba software and source code. I am pessimistic about that. A planet-scale terrain generator is not a library with a manual: quadtree LOD on a curved surface, floating-point precision ten thousand kilometres from the origin, streaming that keeps up with a player moving faster than any designer intended. The working knowledge of all of it sits with three or four people who are employed elsewhere now.

Melba could draw a planet. The studio never had the headcount to put anything on it worth finding.

Both Preface and Prologue are still free on Steam. I would download them while that holds.

#gamedev #realtime3D #proceduralgeneration

## X

A Dutch court declared PlayerUnknown Productions bankrupt on 18 August 2026. Nobody in the industry noticed until 5 December. The filing sat in the Amsterdam register for nearly four months while people assumed Brendan Greene's studio had gone quiet.

The structure is the story. Prologue: Go Wayback!, the game that had to pay wages, was built on Unreal Engine 5. Melba, the in-house Earth-scale world generator, ran the free Preface tech demo. Two codebases, one payroll of about 25 people.

Running two engines is a daily tax. Two build systems, two asset formats, two sets of debugging. Every tool written for one gets written again for the other, or the second project does without it.

The trustee is reportedly looking for a buyer for Melba's source code. A planet-scale terrain generator is a hard thing to sell: quadtree LOD on a curved surface, float precision 10,000km from origin, streaming for a player moving faster than any designer planned.

Buy the repo and you buy a build that compiled on one machine in Amsterdam in August. The people who know why it works are employed somewhere else now.

Melba could draw a planet. The studio never had the headcount to put anything on it worth finding. Prologue's world was terrain, trees and weather with almost nothing a human placed, which is cheap to build and very hard to sell.

[image: shot-01.jpg]
