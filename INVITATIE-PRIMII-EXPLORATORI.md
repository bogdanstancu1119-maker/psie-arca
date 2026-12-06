# An invitation to the first explorers: a system that states its own limits

> Publicat și pe https://hidra-smart-core.com/primii-exploratori

Hydra-PSIE is a structural framework: a core that keeps working offline, agents that appear when a measured need appears, and public registers that show what was measured and what was not. It is not a chatbot with a logo. It is an attempt to build an autonomous system that states its own limits instead of hiding them behind promises.

## What is already tested, repeatedly, internally

- **The payment loop.** A signature-verified Stripe event is the only thing that starts delivery.
- **Key issuance and regeneration.** A new key is issued, the old one is suspended, and the usage counter is preserved.
- **The quota counter.** Every call is counted, and the counter can be read at any time.
- **The orchestrator.** It asks two different models, filters each answer, and keeps only what both support.

All of that runs on the same code that is published now.

## What has not been tested: you

External scale testing has not happened yet: different people, different networks, unexpected scenarios. That is exactly the role of the first explorers. You are not buying a promise. You are testing a framework that publishes its own measurements.

## Known limitations, stated before anything is paid

- **No IP restriction yet.** A leaked key can be called from any address, so treat the key as a secret.
- **No request-level log yet** in the dashboard. What exists is the counter, the expiry date and the quota.
- **Experimental prototype.** Not for critical systems, sensitive data or production.

If a limit is not written on the page, it is not a hidden feature. It is a gap nobody has measured yet.

## What an explorer does

1. Read what is tested and what is not: https://hidra-smart-core.com/primii-exploratori
2. Try the free deterministic filter, no key and no account: https://hidra-smart-core.com/filtru-llm
3. Report what breaks, with the page and the steps. The form needs no account.
4. If the report is valid, your name or handle is listed publicly among the first explorers.

Every fixed bug is written in the public journal, failures included. Nothing disappears into a closed ticket.

## Why publish the failures

Because a system that only shows successes cannot be verified. The registers behind these pages are the product: what was measured, what was not, and why.

If this is the kind of software you want to exist, the fastest way to help is to break it carefully and tell us exactly how.
