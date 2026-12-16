## LinkedIn

UV packing is the one step in a UV workflow that scales with hardware, and it is worth understanding why.

Unwrapping is a solve. A connected mesh, an energy function to minimise, every vertex pulling on its neighbours — you cannot hand half of that to a second GPU and let the two ignore each other. That is why a GPU unwrapper has to port the solver itself.

Packing is a search. Here is a box, here are four hundred islands, here is a margin and a rotation step. Try an arrangement, score it, try another. Attempt 9,000 depends on nothing that happened in attempt 8,999, so there is no shared state and nothing for two devices to synchronise. UVPackmaster runs its heuristic search across the CPU and every GPU in the machine at once, through CUDA or Vulkan, and keeps the best layout any of them found.

Which means extra hardware mostly buys density rather than time. In the same twenty seconds of wall clock the search gets through more candidates, so the sheet it settles on is tighter. On a 4K map, thirteen points of packing efficiency is roughly 2.18 million pixels of recovered area — a 1477-pixel square you were otherwise shipping as empty space, in every memory budget that asset appears in.

Two notes from a production seat. Texel density tools belong in the packer, because a character at 10.24 px/cm beside a prop at 5 px/cm gets diagnosed as "low res texture" and somebody goes off to author a 4K map that was never needed. And packing efficiency quoted without a margin and a resolution is a number about nothing: islands packed to a hair on a 4K sheet are packed to less than nothing three mip levels down.

Set the margin in pixels, state the resolution you set it for, then let the packer win back whatever is left.

#b3d #gamedev #3dart

## X

UV packing scales across every GPU in your machine and unwrapping does not. The reason is the kind of problem each one is, and it changes what the extra hardware actually buys you.

Unwrapping is a solve: connected mesh, energy function, every vertex pulling on its neighbours. Split it across two cards and they have to agree constantly. A GPU unwrapper has to port the solver itself.

Packing is a search: a box, 400 islands, a margin, a rotation step. Try an arrangement, score it, try another. Attempt 9,000 depends on nothing from 8,999 — no shared state, nothing to synchronise. So the CPU and all your GPUs can hunt in parallel.

What that buys is density, not time. Same 20 seconds of wall clock, more candidate layouts tried, tighter final sheet. 13 points of packing efficiency on a 4K map ≈ 2.18M pixels recovered — a 1477px square you were shipping as empty space.

Packing efficiency quoted with no margin and no texture resolution is a number about nothing. Islands packed to a hair at 4K are packed to less than nothing at 1K, which is where the asset lives three mips down.

Set the margin in pixels, state the resolution you set it for, then let the packer take back what is left. In that order.
