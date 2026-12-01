---
title: "Autonomy is not a score: keeping internal and external state apart in a self-measuring system"
tags: ai, architecture, opensource, agents
---

Most "autonomous agent" projects report a number and hope nobody asks where it came from. This is a short note on the opposite choice, with the real figures and the parts that still do not work.

## The problem with one score

A self-measuring system flatters itself by default. Every input it can reach — an API latency, a human clicking a page, a third-party quota, a quiet Sunday — lands in the same average. When an external service goes down, the system looks internally degraded. When the author wants a better number, the easiest move is to smooth the average.

Both are the same bug: **one number, no provenance.**

## What we did instead

**Two registries.** Internal state (organs, laws, reflexes, genes, chains, language) and external state (public surfaces, third-party APIs, a Tor gate, outside perspectives) are measured separately and never averaged together.

The composite is declared, not discovered:

```
composite = 0.6 × internal + at most 0.3 × everything external + 0.1 unattributed
declared scale = 0.9
```

The 0.1 is not a rounding artifact. It stays unassigned so that the scale never looks full, and so nobody can read a 0.9 as a perfect score. Everything external — however many parts it has — is summed and capped at 0.3, because an API being up is not the same kind of fact as an organ producing evidence.

**Missing is a value.** No metric defaults to zero. Each is either measured (with definition, formula, source, timestamp and pulse ID) or reported as *unmeasured* with the reason: stale source, empty registry, open circuit, missing instrument. Zero is a measurement; "we do not know" is not zero.

**The measurement never writes the number.** A band regulator watches two declared bands — SDI between 0.0000001 and 0.3, and cohesion, structural autonomy and two other measures between 0.95 and 0.999999. It can only ask the organ that produces a value to re-measure or repair it. When a value cannot move, it reports out-of-band instead of rounding it in.

## Real numbers, from one pulse

At pulse `puls_20261201171324_itpy05` (2026-12-01, 17:13 UTC):

| Measurement | Value |
| --- | --- |
| Internal | 0.6944 (weight 0.6) |
| External | 0.5236 (capped weight 0.3) |
| Composite | 0.5737 on a declared 0.9 scale — 0.6374 over what could be measured |
| SDI | 0.11, inside its band |
| Organs counted / with human-triggered evidence today | 127 / 12 |

That last row is the interesting one. 115 organs can only be started by a person. They are reported as *unused*, not as dead and not as zero, and they pull the external part down honestly. A system that hid this row would look about 0.2 healthier.

## Bounded self-repair

Every five minutes a guard checks the pulse and the informational breathing: is the pulse fresh, do the organs breathe in the same tick, does the chain link to the previous pulse. If it finds up to three incoherences, it repairs them through the organ that produced them. Above three, it stops and declares — because at that point a repair is more likely to amplify an error than to fix one. A 30-minute cooldown prevents the same repair from looping when the last attempt changed nothing.

The first time it ran, it found three and fixed three, and then reported honestly that a fourth check — cohesion below target — was a failure it could not repair. That failure is still in the record.

## What still does not work

- **The Tor gate is not attested.** The launch package exists; no external node has confirmed the .onion address. Attested interactions: 0. It is reported as awaiting an external node, not faked as live.
- **No independent audit.** Every figure comes from the system's own organs. That is precisely why the internal registry is not in the public projection — an internal observation is not external proof.
- **The external 0.3 can stay low for months**, because it depends on humans and third-party APIs.

## The transferable part

If you are building agents that report on themselves, three rules survive contact with reality:

1. Split the score by who produces the evidence, and cap the part you do not control.
2. Make "unmeasured" a first-class value with a reason attached.
3. Let the repair path be narrower than the measurement path, and let it stop.

None of this needs a language model. All of it needs the willingness to publish the row that makes you look worse.

*Live numbers, method and glossary: https://hidra-smart-core.com/observare · Free API, no key: https://hidra-smart-core.com/api*
