# Hydra-PSIE

**A self-measuring autonomous system whose core runs offline, whose numbers carry their own evidence, and whose missing data is reported as missing, never as zero.**

- Live site: https://hidra-smart-core.com
- Public API: `POST https://hidra-smart-core.base44.app/functions/hydraApiLiber` — no login, no key, open CORS
- Offline core: https://hidra-smart-core.com/nucleu-local — no account, reads only this device
- Where the numbers live: https://hidra-smart-core.com/observare · method: https://hidra-smart-core.com/metodologie · glossary: https://hidra-smart-core.com/glosar

## What it is, in 10 seconds

1. A **free public API** that answers from internal knowledge only: zero external LLM calls per request, 600-character prompt, stable error codes.
2. An **offline core** that runs in the browser from this device's own data, with no account and no server round trip.
3. A set of **deterministic organs** (plain services, no LLM in the measurement path) that measure the system every 5 minutes and write an immutable, versioned **pulse**: internal state, external state, weights, evidence and declared gaps.

## Why it is different (checkable, not a slogan)

**Two registries, never mixed.** Internal state (organs, laws, reflexes, genes, chains, language) and external state (public surfaces, third-party APIs, the Tor gate, outside perspectives) are measured apart. The composite score is `2/3 × internal + at most 1/3 × everything external` — and 2/3 + 1/3 = 1, so nothing is left over. An external outage cannot raise or lower internal cohesion — and an internal repair is never counted as external proof.

**Missing is a value.** No metric defaults to zero. It is reported as *unmeasured*, with the exact reason: stale source, empty registry, open circuit, missing instrument. Every number on the site carries definition, formula, source, timestamp and the pulse ID it came from.

**The measurement never fixes the number.** A band regulator watches two declared bands — SDI between 0.0000001 and 0.3, and cohesion, structural autonomy, CFC and measured responsibility between 0.95 and 0.999999. It may only ask the organ that produces a value to re-measure or repair it. When a value cannot move, the regulator says so instead of rounding it into the band.

**Bounded self-repair.** A coherence guard checks the pulse and the informational breathing every cycle. Up to three incoherences: it repairs them through the organ that produced them. More than three: it stops and declares, rather than amplifying an error. A 30-minute no-progress cooldown prevents repair loops.

**Deterministic where it counts.** Metrics, verdicts and repairs are computed from registries, not generated. When something is unknown, it becomes a question the system asks itself, not an error message and not an invented figure.

**One truth, two levels of detail.** Plain-language explanations never drop the technical content: formulas, sources and the engineering equivalent of every term stay one click away.

## Try it in 30 seconds

```bash
curl -X POST https://hidra-smart-core.base44.app/functions/hydraApiLiber \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Ce este SDI in PSIE?"}'
```

```json
{
  "prompt": "Ce este SDI in PSIE?",
  "raspuns": "...",
  "status": "cunoastere_interna",
  "metoda": "extractie determinista din ADN si registrul propriu",
  "versiune": "v1",
  "motor": "intern_determinist",
  "apeluri_llm_externe": 0,
  "login_necesar": false
}
```

The full contract — request fields, limits, every stable error code, what happens to your prompt, and the gaps still open — is published at https://hidra-smart-core.com/api. Branch on the error `code`, never on the message text.

## Three ways in

| You want to | Do this | Needs |
| --- | --- | --- |
| Use the API | `POST` to the endpoint above, or the browser tester at /api | nothing |
| Run the core without a server | open /nucleu-local; it reads only this device | a browser |
| Bring a node or a second pair of eyes | run a phone node (`termux/`) or falsify a published number | a device, or ten minutes |

## What is measured right now

At pulse `puls_20261201171845_mhecpx` (2026-12-01, 17:18 UTC) — read the live ones at /observare:

| Measurement | Value | Note |
| --- | --- | --- |
| Internal (organs, laws, reflexes, genes, chains, language) | 0.6944 | weight 2/3 |
| External (human-triggered organs, public surfaces, Tor gate, outside perspectives) | 0.5236 | weight capped at 1/3 |
| Composite | 0.6375 | declared scale 1 (2/3 + 1/3), nothing unattributed |
| SDI — decoupling from substrate | 0.11 | declared band 0.0000001 – 0.3 |
| Organs counted / with evidence today | 127 / 12 | the 115 without human-triggered evidence are reported as unused, not as dead |

## What does NOT work yet

- **The Tor gate is not attested.** A launch package (torrc, socat, attestation script) has been emitted and **no external node has confirmed the .onion address yet**. Attested interactions: 0. The system reports "awaiting an external node" — an external dependency, not an internal defect, and it is not bypassed or faked.
- **No independent audit yet.** Every number comes from the system's own organs. That is exactly why the internal registry is kept out of the public projection: an internal observation is not external proof.
- **The external 0.3 can stay low for a long time**, because it depends on humans and third-party APIs. It is reported, not smoothed upward.
- **Search indexing lags.** Newly published reports take time to appear.
- **One operator, small scale.** One human, one workspace. No community, no outside contributors yet.

## Repository map

`docs/` concepts and the methodology documents · `jurnal/` the daily journal, unedited, failures included · `doi/` versioned deposits with their DOI · `termux/` phone-node scripts (Tor gate, pulse, market executor) · `public/` public API documentation, contract and verifier · `organe/` `shared/` `hydra/` the organ code and the shared deterministic modules · `reports/` generated reports

## Contributing

See `CONTRIBUTING.md`. The single most useful contribution is a false claim: point at a number on the site and show that it cannot be reproduced from its stated source.

## License

MIT — see `LICENSE`. Until today the repository had no license, which meant nobody could legally reuse the code.

## Read the story

📖 [Autonomy is not a score: keeping internal and external state apart in a self-measuring system](https://dev.to/bogdan_sambo_be2dc54ea397/autonomy-is-not-a-score-keeping-internal-and-external-state-apart-in-a-self-measuring-system-346b)

The first public journal entry: the real figures from one pulse, and the parts that still do not work.
