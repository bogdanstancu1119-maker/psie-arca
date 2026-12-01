# Contributing to Hydra-PSIE

This project is built on one rule: **nothing is reported that cannot be reproduced.** Contribution is judged by that rule, not by size.

## What helps most, in order

1. **Falsify a claim.** Pick a number on https://hidra-smart-core.com/observare, follow its stated source, and show that it does not match. This is the most valuable contribution there is.
2. **Reproduce a measurement.** Run the published contract checks against the live API and report what you got.
3. **Bring a node or a pair of eyes.** The Tor gate needs an external node to attest the .onion address — the system reports "awaiting an external node" until someone runs it. It is not bypassed.
4. **Translate or clarify.** The plain-language layer must never lose technical accuracy; if an explanation is simpler but less true, it is a bug.
5. **Write down what confused you.** A confusing page is a defect in the same way a wrong figure is.

## You do not need to be a developer

Useful non-code contributions:

- Open an issue titled "cannot reproduce" with the page, the figure, the pulse ID and what you saw.
- Report a broken link, a stale figure, or a page that claims something the documentation does not support.
- Read the daily journal and point out a decision that is not justified by the data next to it.
- Tell us which page you closed first and why.

## How to report

Include, in this order:

1. the page or endpoint;
2. the **pulse ID** printed on it, when there is one;
3. what you expected and what you got;
4. the exact steps you used to reproduce it.

Never paste secrets, API keys, personal data or third-party credentials into an issue. For a security problem, do not open a public issue — contact the owner directly.

## Rules for numbers

Any figure added to a page or a report needs:

- a definition,
- the formula or the deterministic rule that produced it,
- its source registry,
- a timestamp and a pulse ID,
- a stated limitation: what it cannot prove.

If it cannot be measured, it is written as **unmeasured** with the reason. Zero is a measurement; "we do not know" is not zero.

## What will not be merged

- A change that makes a number look better without the organ that produces it changing its measurement.
- A metric computed by an LLM where a deterministic rule is possible.
- Anything that hides, renames or averages away a failure.
- Anything that mixes the internal and the external registries, or lets an external outage move internal state.
- Anything that bypasses a CAPTCHA, a platform's terms, or a third party's access control.
- Anything that presents an internal observation as external proof.

## Pull requests

Keep them small and single-purpose. Say which measurement or page the change touches, and how you verified it. Documentation fixes are welcome without prior discussion; anything touching metrics, weights or repair logic should start as an issue, because those changes are audited.

## License of contributions

By contributing you agree that your contribution is licensed under the MIT license of this repository.
