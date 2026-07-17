# Contributing

Thank you for helping make practical AI easier to understand.

## Good contributions

- correct an outdated free-plan or benchmark claim with an official source
- clarify confusing language without removing an important limitation
- add a tested workflow, prompt, checklist, or example
- improve navigation, accessibility, and mobile readability
- report broken links, duplicated advice, or unsafe guidance

## Evidence rules

For time-sensitive facts:

1. Link the direct official documentation, pricing/policy page, model card, paper, dataset, or live primary leaderboard.
2. Include the date checked and region if availability differs.
3. Quote sparingly. Paraphrase faithfully.
4. Label preview/preliminary results.
5. Do not use affiliate roundups or search snippets as the only source.

For free tools, state the kind of free access and the important limit. For benchmarks, state the task, model version/mode, date, and setup caveat.

## Writing style

- write for a motivated beginner
- lead with the useful outcome
- define jargon or link the glossary
- use short examples and concrete checks
- avoid hype, fear, and false certainty
- avoid em dashes
- never hide safety/privacy advice in vague disclaimers
- credit only RepoEnjoyer unless maintainers approve otherwise

## Pull request checklist

- [ ] change solves one clear reader problem
- [ ] claims are sourced and verification dates are accurate
- [ ] new pages are linked from navigation where appropriate
- [ ] relative internal links work
- [ ] Markdown tables and Mermaid render clearly
- [ ] examples contain no real credentials or personal data
- [ ] generated content was reviewed by a person
- [ ] `AI_HANDOFF.md` was updated if structure or policy changed

Run before submitting:

```bash
node scripts/check-internal-links.mjs
node scripts/check-freshness.mjs --max-days=120
npx markdownlint-cli2 --config .markdownlint.json '**/*.md'
```

The freshness check verifies dates, not truth. Re-open the primary source before updating a dated claim.

## AI-assisted contributions

AI assistance is welcome. You remain responsible for every claim and change. In the pull request, say what AI helped with, which primary sources you checked, and how you verified the result. Never paste private repository data into an unapproved service.

## Suggesting a tool

Use the tool request issue template. Inclusion is based on reader value, clear limitations, source quality, and maintenance burden. It is not an endorsement, award, or paid placement.
