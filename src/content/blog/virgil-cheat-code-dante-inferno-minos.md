---
title: "Virgil has a cheat code in Dante's Inferno. Minos interrupts it"
date: 2026-12-23
category: Games
excerpt: "Virgil gets past Charon and Minos with the same sentence, word for word. In Oltremondo - Iter Animae, a boss fight had to fit inside it."
cover: /img/blog/virgil-cheat-code-dante-inferno-minos/cover.jpg
draft: true
sources:
  - outlet: "Game Developer: The secret to Mario level design"
    url: https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design
  - outlet: "Project Gutenberg: Dante's Inferno, translated by Longfellow"
    url: https://www.gutenberg.org/ebooks/1001
  - outlet: Oltremondo - Iter Animae, official site
    url: https://www.gianlucascattarella.it/oltremondo/
---

I've got a line in my game that skips bosses, and Dante wrote it about seven
hundred years ago.

The usual disclaimer: the game is my own. It's Oltremondo - Iter Animae, an
action RPG through the whole Divine Comedy, and I'm making it with a small
team. So read this as a developer talking about their own work.

In Canto III, Charon refuses to let a living man near his boat. Virgil answers
him with one sentence:

> Vuolsi così colà dove si puote<br>
> ciò che si vuole, e più non dimandare.

Longfellow has it as "It is so willed there where is power to do that which is
willed; and farther question not." In plainer words, the order comes from the
top, so stop asking. Charon goes quiet. Two cantos later Minos, the judge of
the dead, tries to stop Dante too, and Virgil gives him the same answer, word
for word.

If you grew up typing cheat codes, you know what that is.

## Teach it, repeat it, vary it, break it

Look at what Dante does with that sentence as the journey goes down. Charon
teaches you that it works. Minos repeats it, identical, so you start to trust
it. In Canto VII, in front of Plutus, Virgil changes the words, "vuolsi ne
l'alto, là dove Michele fé la vendetta del superbo strupo", and the monster
drops like a sail when the mast snaps.

Then comes the city of Dis. Virgil walks ahead to talk to the devils at the
gate, and Dante writes that he couldn't hear what was said, so we never learn
whether it was the same sentence. We only see the result: they shut the gate in
Virgil's face. Three guardians have taught you that the right words open the
way, and at the fourth, words aren't enough. It takes a messenger from Heaven,
one canto later, with a touch of a little wand.

<figure>
  <picture>
    <source media="(max-width: 640px)" srcset="/img/blog/virgil-cheat-code-dante-inferno-minos/four-gates-tall.jpg" width="1080" height="1350" />
    <img src="/img/blog/virgil-cheat-code-dante-inferno-minos/four-gates.jpg" loading="lazy" width="1600" height="900" alt="Chart titled One sentence, four gates. Teach: Charon, Canto III, he goes quiet. Repeat: Minos, Canto V, they walk past him. Vary: Plutus, Canto VII, he drops like a sail when the mast snaps. Break: the devils of Dis, Canto VIII, they shut the gate in his face" />
  </picture>
  <figcaption>The same rule with four guardians, from Canto III to Canto VIII.</figcaption>
</figure>

If you design levels, you've seen this shape before. In 2012 Koichi Hayashida,
who directed Super Mario 3D Land, described it to
[Game Developer](https://www.gamedeveloper.com/design/the-secret-to-i-mario-i-level-design):
you learn a mechanic, you use it somewhere harder, something happens that makes
you think about it in a new way, and at the end you show you've mastered it. He
compared it to the four panels of a manga strip. Italians meet these cantos at
school, and I'd like a level designer in the room when they do.

## Charon is easy

On the river the game does what the poem does. Dante gives Charon "wheels of
flame" around the eyes, so in the game his stare sweeps the beach like a
lighthouse, and whoever it touches walks towards the water. When Virgil says
the line, the fire goes out. The poem only says that his woolly cheeks went
still; putting out the eyes is our reading. There's no fight, because in the
poem there isn't one.

<figure>
  <img src="/img/blog/virgil-cheat-code-dante-inferno-minos/charon-eyes.jpg" loading="lazy" width="1600" height="900" alt="Two views of Charon, an old bearded ferryman with a bare chest: on the left his eyes burn with orange fire, on the right the fire is out and his eyes are dark" />
  <figcaption>Charon before and after Virgil's sentence. Work in progress, from the second part of the game.</figcaption>
</figure>

## Minos is the problem

In Canto V the line works on Minos as well, and the poem moves on. In the game
he's the boss at the end of the demo, and a boss you can silence with one
sentence is a cutscene.

Our first version got it wrong. Virgil said the whole line, Minos ignored it,
you fought him, and at the end Virgil said it again and this time it worked.
Said twice, the sentence lost its weight, and nothing on screen told you why
the second time was different.

So now Minos interrupts him. Virgil starts, "Perché pur gride? Non impedir lo
suo fatale andare", why do you keep shouting, don't stand in the way of a
journey that is fated, and the judge cuts in: "Silence, shade! Here, I am the
judge." You go down into the arena with that sentence still open.

<figure>
  <img src="/img/blog/virgil-cheat-code-dante-inferno-minos/minos-fight.jpg" loading="lazy" width="1600" height="900" alt="Two moments of the Minos fight, seen from behind Dante in his red hooded robe and laurel: on the left his white verses hit the judge's chest, on the right Minos raises both arms to strike, his green serpent tail coiled across the arena" />
  <figcaption>The fight with Minos. Those white strokes are Dante's verses landing. In game, work in progress.</figcaption>
</figure>

You fight him by writing. There's nothing to type: you press attack, Dante writes
a verse in his Book, and the words fly off the page and do the damage. Minos
answers with his claws and with the long tail he judges the dead with. When he's beaten, Virgil finishes the sentence, and
Minos falls silent the way he does in the canto.

<figure>
  <img src="/img/blog/virgil-cheat-code-dante-inferno-minos/minos-interrupts.jpg" loading="lazy" width="1600" height="900" alt="Two views of Minos, a huge horned judge with red scaly skin: on the left he shouts over Virgil's white head, on the right he bows between Virgil and Dante, seen from behind" />
  <figcaption>Left: Minos cuts Virgil off. Right: after the fight, when the sentence is finished. In game, work in progress.</figcaption>
</figure>

In the poem those are four lines in a row, and modern Italian editions print a
colon in the middle. The whole boss fight sits on that colon.

## Try it yourself

Minos and his interruption are already in the demo, which is free and runs on a
Windows PC. You're probably reading this on a phone, so
[leave your email here](https://www.gianlucascattarella.it/oltremondo/kickstarter/?da=blog)
and I'll send you the demo, ready for when you're back at your computer. After
that you'll get an email when there's something new to show, and one when the
Kickstarter opens.

When you adapt a book you love, the parts that don't fit a game look like
obstacles, and cutting them is quick. This one cost us a rewrite of the
scene, and it gave the fight a beginning and an end that were already in the
text. I'd rather interrupt Dante than cut him.
