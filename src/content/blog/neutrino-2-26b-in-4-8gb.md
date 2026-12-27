---
title: "Neutrino-2: 26B in 4.8GB, 6.3GB in memory"
date: 2026-12-27
category: AI
excerpt: Fermion Research squeezed a 26.4-billion-parameter reasoner to about 1.45 bits a weight. The file is 4.8GB. The full context window wants 6.3GB.
cover: /img/blog/neutrino-2-26b-in-4-8gb/cover.svg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-startup-crams-26-4b-reasoning-model-into-4-8gb-file-for-fanless-macbook-air-and-8gb-nvidia-gpus-neutrino-2-hits-102-tokens-per-second-but-early-testers-report-endless-loops
  - outlet: Notebookcheck
    url: https://www.notebookcheck.net/26B-reasoning-model-squeezed-into-4-8-GB-runs-on-a-fanless-MacBook-Air.1487762.0.html
  - outlet: Neurohive
    url: https://neurohive.io/en/news/neutrino-2-compressed-inkling-2-mini-macbook-air/
artistView:
  take: "Compression this aggressive is a pipeline decision before it is a quality one. On a workstation the question was never whether the model loads — it is what is left on the card once it has."
  works:
    - "Performance: a 131MB helper model buying a 2.3x decode speed-up is the right shape of optimisation for a fanless laptop, where the thermal budget decides more than the core count does."
    - "Memory: at 4.8GB the weights can sit beside a scene rather than in place of one, which is the condition for wiring a local reasoner into a working pipeline at all."
  misses:
    - "Verification: a compression claim with no published format and no outside replication is a vendor benchmark, and reads as one until somebody who did not build it runs the tests."
    - "Memory: an 8GB card holding the full context window has about 1.7GB spare, so on that card the model is the only thing running."
draft: true
---

The file is 4,795,427,584 bytes.

Divide by 26.4 billion parameters, multiply by eight, and you get about **1.45 bits for every weight in the model**. Less than two coin flips to store a number that began life as sixteen bits of floating point.

That is Neutrino-2, which Fermion Research put out over Christmas: a squeezed copy of Inkling-2-Mini, the 26.4-billion-parameter reasoning model Thinking Machines Lab released in November. The official download runs to roughly 19.5GB, and the memory Thinking Machines recommends for it is 32GB. Neutrino-2 is a quarter of that size, and per Tom's Hardware on 26 December it will run on a passively cooled 16GB MacBook Air and on Nvidia cards carrying 8GB of VRAM or more.

Eight gigabytes is the card a great many people reading this are rendering on. So it is worth doing the rest of the arithmetic.

## What is already compressed, and what got compressed again

The 19.5GB official release is not raw weights. Twenty-six billion parameters at sixteen bits would be about 53GB, so the base download has already been through a quantizer — 19.5GB works out near 5.9 bits a weight on average, which is the signature of a model stored mostly in four bits with the embeddings and a few sensitive layers kept wider.

Fermion took that and went to 1.45. Four times smaller again, on a file that was already squeezed once.

How is the interesting question, and it is the one nobody outside the company can answer, because Fermion has not named the format or published a bits-per-weight figure of its own. Every such number in circulation this week, mine included, is derived from dividing the file size by the parameter count. One write-up puts it at 1.34 and ties it to a trellis coding scheme; a Hugging Face listing for one build describes bit widths varying from one to five across the model. Those are not the same claim, and until the method is written down they cannot be reconciled.

Sub-two-bit quantization is real and it works, broadly, by giving up the idea that each weight gets its own slot. Weights get grouped, the group gets a shared codebook, and what is stored is an index into it. The accuracy you keep depends entirely on which layers you protect and how the codebook was fitted. That is the part a one-line file size cannot tell you.

## The 8GB number, and the 6.3GB number

Here is where it lands on a desk rather than in a headline.

The tested machine was a 16GB M5 MacBook Air. On it, the weights plus the full 131,072-token context occupy about 6.3GB of memory, leaving something like 9.7GB for everything else. That is a comfortable laptop configuration and the reports are consistent about it.

On an 8GB graphics card the same 6.3GB leaves 1.7GB.

I have not found a published consumer-GPU benchmark for Neutrino-2 at all — the only GPU figure Fermion gives is server-side, 2,073 tokens a second on a single H100. The community guides that do target 8GB cards run the model at 32K context rather than 131K, which is a quieter claim than the headline and a more honest one. Cut the context and the arithmetic improves; keep it and the card is full.

For anyone running this next to actual work, 1.7GB is the number that matters. A Blender viewport with a scene of any weight in it will take more than that before you have asked the model a question, and when VRAM runs out the allocator starts evicting textures rather than politely declining. The people building [direct VRAM sharing between Nvidia and AMD cards on Linux](/blog/vramshare-nvidia-amd-vram-linux/) are solving the same shortage from the other end, and their own notes are candid that the fix is slower than system RAM in places. Memory on one desk is a fixed budget. A smaller model does not create headroom so much as it changes who spends it.

## Where the speed comes from

102.1 tokens a second, sustained, on a fanless laptop is the figure doing most of the work in the coverage. It comes with a condition attached: it needs a 131MB speculative decoding head alongside the model. Without that helper the same machine manages 44.4.

So the headline speed is a 2.3x multiplier on top of the model, bought for 131MB. Speculative decoding has a small model guess several tokens ahead and the large one verify the guess in a single pass — when the guesses are good you get several tokens for the price of one, and when they are bad you pay a little extra. On a chip with no fan, where sustained throughput is a thermal question before it is a compute one, that trade is well chosen.

Comparing it to the base model's 71.9 tokens a second is tempting and not quite fair: that figure was a coding task on a 48GB MacBook Pro, a different workload on a different machine.

## What the benchmarks are, and are not

Fermion reports Neutrino-2 holding 98.8% of the original's average across nine benchmarks — 86.97 against 88.01. That average hides a spread. On GPQA-Diamond, graduate-level science questions, the score falls from 85.6% to 78.8%. Maths and coding held up.

The shape of that is what you would predict. Compression costs you stored facts before it costs you procedure, and recall was the weak spot of a small model before anyone quantized it. A model that can still reason through a problem but has lost some of what it knew is a specific kind of tool, and it is a reasonable one to want locally.

Every number in the paragraph above is Fermion's own. Nobody independent has replicated the retention claim yet. The 53-task local benchmark I can find that was run by an outsider tested the base Inkling-2-Mini on a 96GB M3 Ultra, scoring it 95.4 against 94.9 for Qwen3.8-27B — close enough that the author declined to call a winner, and in any case not a test of this file.

Then there are the loops. Fermion says none of its 11,689 test prompts ended in a repetition loop; Tom's Hardware reports early users hitting exactly that. Both can be true. Repetition is the classic failure mode of a heavily quantized model, it shows up on prompts a benchmark suite does not contain, and 11,689 prompts chosen by the people who built the thing is not the same population as everyone who downloaded it in a week.

Which is the test that is still running. When [Meta put a 30B model on a desktop card in August and gave the weights away](/blog/meta-put-a-30b-model-on-your-desktop/), the thing that made it usable was not the benchmark table — it was four months of people finding where it broke. Neutrino-2 is four days old.
