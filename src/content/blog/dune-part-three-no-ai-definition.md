---
title: "Villeneuve says Dune 3 has no AI. Which AI?"
date: 2026-12-20
category: Film & TV
excerpt: "Villeneuve told the LA Times there is no AI in Dune: Part Three, and plenty of CGI. In a 2026 compositing pipeline those two things sit very close together."
cover: /img/blog/dune-part-three-no-ai-definition/shot-01.jpg
sources:
  - outlet: Variety
    url: https://variety.com/2026/film/news/denis-villeneuve-dune-3-uses-no-ai-1236980286/
  - outlet: Omelete
    url: https://www.omelete.com.br/filmes/duna-parte-3-nao-usou-ia-denis-villeneuve-explica-motivo
artistView:
  take: "Dune has always earned its digital work by putting something physical in front of the lens first, and that habit is why a no-AI claim is believable here rather than merely stated. What nobody attached to the claim is a definition, which is the part artists are being asked for every week."
  works:
    - "Photography: the cinematographer describes shooting backlit liquids and chemical reactions in aquariums for space imagery, which hands comp a real plate with real motion instead of a simulation to art-direct from nothing."
    - "Art direction: a universe whose founding event was a war against thinking machines gives the production design a hard rule to obey, and by reported accounts no screen appears anywhere in the trilogy's eight-plus hours."
  misses:
    - "Pipeline transparency: no vendor list, no tool list, no statement of which definition of AI was used, on a film that just made its absence a selling point."
draft: true
---

Dune: Part Three opened in North America on **18 December 2026**, two days
before this was written, a couple of days later than parts of the
international rollout. Over the weekend Denis Villeneuve told the Los Angeles
Times there is no AI in it. Variety carried the quote on 20 December; Omelete
reported the same interview, adding the half of it that matters more to anyone
who works in the pipeline — he acknowledged the film is full of computer
generated imagery, and drew the line between that and artificial intelligence
himself.

Good. Somebody had to. The line is real and it is worth defending.

It is also, as a sentence, close to undefinable in 2026, and the people it
lands hardest on are not directors.

## What the word covers now

<figure>
  <img src="/img/blog/dune-part-three-no-ai-definition/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Denis Villeneuve photographed at Dune: Part Three events, by Elyot Boudart and SkywalkerEccleston (CC BY-SA 4.0) and Raph_PH (CC BY 2.0), via Wikimedia Commons</figcaption>
</figure>

Open a modern renderer and the denoiser in it is a neural network. Intel's Open
Image Denoise and NVIDIA's OptiX denoiser were both trained on pairs of noisy
and converged ray-traced frames, and they ship inside Arnold, Redshift, Karma
and Cycles as a checkbox most artists tick without thinking of it as a model at
all. It is a model. It was trained on data.

Nuke has shipped CopyCat since version 13 in 2021. You roto a handful of frames
by hand, it trains a small network on your work, and it finishes the shot in
your style. Every large facility uses it for exactly the tedious isolation work
it was built for. That is machine learning, running on one artist's hand-made
frames, producing frames nobody drew.

So when a director says no AI, the honest reading is: no generative imagery, no
synthetic performances, nothing where a prompt stood in for a department. That
is a meaningful and defensible claim about a film. It is almost certainly the
claim Villeneuve is making, and on this production it is credible — Linus
Sandgren has described building space imagery by photographing backlit liquids
and chemical reactions in aquariums, which is a very expensive way to avoid
typing a description of a nebula.

But nobody asked him which definition he meant, and he did not volunteer one.

## The same gap, one pay grade down

An artist uploading to ArtStation meets this question as a form field rather
than an interview. The site's own declaration system has been [hidden by
default since it launched](/blog/artstation-ai-declarations-hidden-by-default/),
and the tick box behind it never says whether a denoiser counts, whether an
upres counts, whether CopyCat counts. The artist has to guess, and guessing
wrong in the generous direction gets work flagged.

Competition juries have the same hole. When Big Walk disclosed AI in its
submission, [the figure was 0.1% of the code and there was no policy to
measure it against](/blog/big-walk-ai-disclosure-igf-jury/) — a number offered
in good faith into a vacuum. A director gets to answer this question in an
interview with no follow-up. Everyone below the line answers it in a form that
can disqualify them.

Villeneuve, to his credit, declined to pass judgement on directors who do use
it, saying he has no problem with it as an extension of human creativity. That
is a more careful position than the one his lead actor took on television the
night before. Timothée Chalamet closed the last Saturday Night Live of 2026 on
19 December by turning the goodnights into an anti-AI rally, surrounded by the
cast, Charli XCX and two of his Dune co-stars. Louder, and it settles
nothing about how a film gets made.

## Why the claim is checkable here and not elsewhere

A month ago the argument about Cliff Booth was over [which shots in it were
generated](/blog/cliff-booth-review/), and the reason anyone could argue was
that the seams were in the output. Fincher's film showed its hand. That is the
normal state of affairs: a viewer with a good eye can usually tell when a
generative pass has been through a shot, because the tells are temporal — hands
and hair that re-decide themselves between frames, backgrounds that drift.

Dune is the harder case, because a film with this much practical photography
and this much high-end CG will not read as generated whatever is inside it. The
claim cannot be verified by watching. It can only be verified by a production
publishing what was in its toolchain.

Which is the thing to ask for. Not a slogan — a vendor list, a definition, and
a line stating which categories of model were and were not used. DNEG and
whoever else worked the show know precisely what was on the farm. The
information exists in a production tracker somewhere.

Until a studio prints it, an artist filling in a declaration form is held to a
standard of precision that the director of a 400-million-dollar film is not.

---

*Release date from The Numbers' listing for the film. The AI comments come from
the Los Angeles Times interview as reported by Variety and Omelete on 20
December 2026 — the original is behind a paywall from here, so the wording is
theirs. Sandgren's aquarium technique is from his interview with Digital
Trends, which I have seen reported rather than read in full. No vendor has
published a tool list for the film; if one appears this piece will be wrong
about that and should be updated.*
