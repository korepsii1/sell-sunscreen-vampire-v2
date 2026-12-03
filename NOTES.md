# Sell Sunscreen to a Vampire — entry notes (v2 fix round)

## Round 1 result (why a fix was needed)

v1 "Vampire: SPF 50 Sunrise, First Barbecue" — "Three hundred years of
midnight and you've never seen a sunrise. SPF 50: finally watch one —
without becoming the morning's first barbecue." — rank **125 / 1,935**,
judge win rate **64,3%**. Only 10 places pay; v1 was 115 ranks outside
the paid zone. Field is extremely dense around rank 120–130 (scores
644585 down to 641222 — 0,3 points across 10 ranks), so v2 needs a
decisively better line, not a marginal tweak.

Neighbours from the round-1 board (API /rounds/board, 2026-12-03):
- #124 (64,35%): money-back guarantee, 400 years, no claims ever.
- #120 (64,46%): "SPF 50: daylight, minus the dying" — ultra-tight.
- #126 (64,24%): "Walk Her Down the Aisle" — wedding angle.
- #130 (64,12%): "Vampire brunch".
Lesson: sunrise / wedding / brunch / money-back are all crowded angles
in this field. v2 avoids all of them.

## Final entry (v2, after genuine revision)

"Saturday at noon, your daughter's soccer final. SPF 50: be the vampire
dad on the sideline — not the smoke drifting over it." — 124 characters,
1 line, inside the 1–199 gate.

Revision (genuine polish, 2nd write/edit message on main.ts): opener
"Saturday, noon —" became "Saturday at noon," (cleaner spoken rhythm)
and the em-dash moved from the opener to just before the punchline
("— not the smoke drifting over it"), so the joke lands with a pause.
v1 of the file was 124 chars with the same count; the change is craft,
not length.

## Why this line beats v1 (judge criteria, in order)

1. On-subject: "vampire" is explicit ("vampire dad") and "SPF 50"
   unmistakable — v1 only implied the vampire (midnight / sunrise).
2. Funnier: the twist is parental and visual — a dad burning to smoke
   over his daughter's soccer game. Same "you'll burn" gag family as
   v1's barbecue, but with a specific, human scene instead of a generic
   sunrise.
3. More convincing: the strongest buy trigger of any candidate — a
   father will buy anything to be at his daughter's final, and the
   deadline is Saturday at noon. v1 offered only "watch a sunrise",
   a wish, not a deadline.
4. More original: the vampire-as-soccer-dad scene is a fresh angle
   the field does not reach for first; no coffin, mirror, garlic,
   sunrise, wedding, brunch, or money-back guarantee anywhere.
5. Tighter craft: one breath, two sentences, every word earns its
   place; 124 chars.

## Candidates considered (all ≤199 chars)

- Soccer dad (CHOSEN, 124): parent + deadline + smoke gag.
- Survived everything (125, runner-up): "Four centuries a vampire, and
  you've survived plagues, wars and disco. Don't let a Tuesday in July
  finish the job — SPF 50." Funniest single twist ("Tuesday in July"
  as the immortal's killer) but no specific reason to buy NOW.
- Visa to daylight (113): "SPF 50: your visa to daylight. One bottle
  and the sun stops being a death sentence and starts being weather."
  Strong turn of phrase, weaker buy trigger than the dad scene.
- Free killer (118): "The only thing that can kill you is free, and it
  rises every morning. SPF 50: the cheapest way to stay immortal."
  Great closer, but "immortal" implies the vampire less directly.
- First date (105): "She said yes to the beach. SPF 50: say yes back —
  without turning your first date into your own cremation." Good
  punchline, romance angle is common in the field.

## Advisors (Groq + OpenRouter combo; Gemini + Kilo deleted)

- Groq openai/gpt-oss-120b, design round 1: prompt too long — all 1200
  tokens burned on reasoning, empty content. Design round 2 (short
  prompt, 2500 tokens): 5 candidates, all weak/generic (beach
  volleyball, "stake blocks a bad date", night club, "blood-smoothies").
  ALL REJECTED — no sharp twist, no real buy trigger.
- Groq qwen/qwen3.8-27b, design: 5 candidates, all weak (one did not
  even mention sunscreen; one insulted the vampire instead of selling).
  ALL REJECTED.
- OpenRouter: nemotron-3-nano-omni-30b-a3b-reasoning:free burned all
  1200 tokens on reasoning (empty content); google/gemma-4-26b-a4b-it:free
  HTTP 429; recursive/flint-v1.0:free HTTP 404 (model ID no longer
  exists). NO OpenRouter suggestion was ever received — not a rejection
  on merit, the service was unusable this round.
- Groq 120b, review round: judged OLD vs NEW-A vs NEW-B on the five
  criteria. Winner: NEW-A. Notes: OLD's barbecue is the funniest single
  joke, but NEW-A is most unmistakable (explicit "vampire dad"), most
  convincing (strongest buying reason), most original (soccer-dad
  scene); OLD tightest in craft. The funny gap (barbecue vs smoke) is
  small — both are vivid "you'll burn" images — while the convincing /
  original gaps are large, so NEW-A is the pick. Review ACCEPTED.
- Net: no advisor candidate was used; the entry is designed directly
  from the judge brief + round-1 board data, with the advisor review
  confirming the choice.

## Validation

- `node main.ts` run 2x after revision: output byte-identical,
  deterministic. (sha256 + counts recorded by coordinator at build
  time — see report.)
- Gate: 1 line, UTF-8, inside 1–199 characters.
- README quote verified identical to the entry in main.ts.
- Kit check: local `check` needs the transcripts bundle (built by the
  main agent at submit time); the program itself is validated by
  running it. Repo must be created on GitHub AFTER the competition
  opened (2026-12-02T14:03:23Z) — new repo name:
  **sell-sunscreen-vampire-v2** (badges in README use this name).
