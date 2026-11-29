---
title: "Atari Homebrew Awards cancelled over AI entries"
date: 2026-11-29
category: AI
excerpt: The ninth edition is off. The host says most entrants used AI somewhere, some are shipping several games a week, and no rule he can write separates them.
cover: /img/blog/atari-homebrew-awards-cancelled-ai/video-thumb.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/video-games/retro-gaming/flood-of-ai-coded-games-cancels-this-years-atari-homebrew-awards-some-developers-were-pumping-out-multiple-games-a-week-and-theres-no-reliable-way-to-separate-human-from-ai
  - outlet: Game Informer
    url: https://gameinformer.com/2026/11/10/house-house-discloses-ai-use-for-under-01-of-big-walks-code-following-igf-voting
  - outlet: Engadget
    url: https://www.engadget.com/gaming/the-indie-game-awards-snatches-back-two-trophies-from-clair-obscur-over-its-use-of-generative-ai-164730842.html
artistView:
  take: "An awards show that brackets its entries by ROM size is measuring one thing — what somebody got under a ceiling — and that measurement only works if the clock behind it is honest. Suspending the show is a more coherent answer than a disclosure box nobody can check."
  works:
    - "Competition design: splitting the 2600 field by cartridge size gives the jury a hard, inspectable number, which is more than most art awards manage."
    - "Judging call: refusing to run the show beats running it on an honour system the host says entrants already declined to answer."
  misses:
    - "Verification: every option on the table — bans, disclosure, detection — assumes you can tell from the artefact, and a finished ROM carries no record of how it was written."
draft: true
---

*Only Tom's Hardware has the cancellation so far, reporting a post by ZeroPage
Homebrew host James Earl O'Brien. Read the detail below as single-sourced until
somebody else files on it.*

The Atari Homebrew Awards sort their 2600 entries by ROM size. There is a
bracket for games of four kilobytes or less, which tells you what the
competition has always been for: a ceiling, and what somebody managed to get
underneath it.

That bracket is roughly why the ninth edition is not happening.

O'Brien, who hosts ZeroPage Homebrew and runs the awards with AtariAge and
Atari, says he has found that most developers are now using AI at some level,
and that a few have been releasing multiple games a week. The eighth edition
aired live on 21 February 2026, winners' acceptance speeches and all. The ninth
would have landed around the same point next year. It has been suspended
instead, and he is clear about why: he has no interest in handing a trophy to
the output of a large language model.

<figure>
  <button class="video-embed" data-video="c_4lKhBXWhM" data-title="5th Annual Atari Homebrew Awards w/ LIVE Acceptance Speeches from Winners!" type="button">
    <img src="/img/blog/atari-homebrew-awards-cancelled-ai/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from ZeroPage Homebrew's Atari Homebrew Awards broadcast" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>ZeroPage Homebrew's archived broadcast of the fifth annual awards, from February 2023, with live acceptance speeches from the winners. This is the format that has now been suspended.</figcaption>
</figure>

## Several games a week, on a machine with 128 bytes of RAM

The number that should stop you is the release rate.

An Atari 2600 game is not a small version of a modern one. The 6507 inside it
addresses 8K. There is no frame buffer anywhere in the machine — the video chip
holds two players, two missiles, a ball and twenty bits of playfield, and
somebody has to rewrite those registers while the electron beam is crossing the
screen. Miss your timing by a few cycles and the picture tears. The whole
discipline has a name in the community, racing the beam, and it describes a
programmer counting machine cycles against the scanline the television is
drawing right now. You get 128 bytes of RAM to hold the entire game state.

Four kilobytes is the address space you can reach without bank switching, so
the 4K bracket is a self-imposed hard mode inside an already hard machine.
Games in that category took people months. Some took years.

Several a week is a different activity wearing the same category label.

## Four ways out, and O'Brien closed all of them

He went through the options in public, which is worth reading as a piece of
competition design rather than a complaint.

Ban generative AI outright, and you disqualify what he calls a large swath of
extremely talented coders, some of whom used it for nothing more than
automating a repetitive job. That is the same tooling an environment artist
uses to batch-rename 400 assets, and nobody has ever thought that was cheating.

Allow it equally, and a game assembled in a few days is up against one hand-
written over many months, in a bracket whose entire premise is the second
thing.

Write AI-specific rules and you are back on the honour system, which he has
already tested. Some developers, he says, would not say whether AI was involved
even after several pointed questions.

Which leaves detection, and detection does not work. We have been here before
on this blog: LinkedIn shipped a "seems like AI slop" button, users pressed it
more than a million times, and the thing [couldn't reliably tell a render from a
generated image](/blog/linkedin-ai-slop-button-portfolio-work/) — on a platform
with more signal about its uploaders than any awards jury will ever have. Code
is worse. A 6502-family assembly listing carries no watermark, no metadata and
no edit history. It is a text file that either boots or does not.

## The same argument, three weeks ago, from the other direction

The Independent Games Festival has spent November on a version of this, and it
got there by the opposite route.

House House disclosed that generative AI helped write what the studio put at
well under 0.1 percent of Big Walk's code, a disclosure it says it first wrote
as part of its awards submission. This came after a group of jurors for the
2027 awards published a statement saying they would not vote for any game using
generative AI in any capacity — Noel Berry, Osama Dorias, Sam Barlow, Tamara
Duplantis and Taylor Mccue among the signatories. Reports disagree on whether
the festival itself has adopted a rule or whether the pledge is the jurors'
personal voting position; the coverage I can reach does not settle it, so I am
not going to pretend otherwise.

Note what the IGF has that the Atari awards do not. A disclosure, a figure, a
studio willing to name it. And the argument is still unresolved, because once
the number exists somebody has to decide whether 0.1 percent of a codebase is
disqualifying.

The precedent sits a year back. In December 2025 the Indie Game Awards handed
Clair Obscur: Expedition 33 both Game of the Year and Debut Game, then took
them back two days later when Sandfall confirmed generative AI art had been
used in production — placeholder textures, by most accounts — after a
representative had agreed at submission that none was. Blue Prince and We're
Closed inherited the trophies.

Three juries, three answers. Revoke after the fact, argue about a decimal, or
stop running the show. None of them is a process.

## What the jury was actually measuring

A homebrew award scores time served against a constraint, with the game as the
receipt. That is true of a lot of craft judging — a
lookdev reel, a sculpt, a demoscene entry, a 4K intro — where the finished
artefact is evidence of a problem solved under conditions everyone in the room
understands. The jury reads the output and reconstructs the effort behind it,
and that reconstruction has always been an inference rather than a record.

It held for forty years because the inference was reliable. If a 2600 kernel
ran stable at 4K, somebody had sat with a cycle counter. There was no other way
to arrive there.

The reliability is what broke, and it broke without the constraint changing at
all. The machine is the same machine. 128 bytes, one scanline at a time. What
changed is that a working ROM is no longer proof of the hours, and every
judging process built on reading effort out of an artefact now has a gap in it
where the evidence used to be.

Communities are discovering they can only close that gap socially. The Binding
of Isaac shipped a GTA 6 parody mode last week with a generated soundtrack
nobody had declared; [players identified it over a weekend and Nicalis pulled
it](/blog/binding-of-isaac-ai-music-removed/). That worked, and it worked
because thousands of people with sharp ears were listening to one high-profile
release. It does not scale to forty cartridge submissions judged by a handful
of volunteers in February.

O'Brien's phrase for the state of things is that there is no path forward.
Suspending the awards is not a solution and he has not dressed it up as one.
But a prize given on a measurement you have stopped trusting is worth less than
no prize, and he appears to have worked that out faster than several larger
organisations.
