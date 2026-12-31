# Contributing to CyberDetective

Start with [setup](README.md) and [verification](docs/testing.md). Keep changes focused. Include a screenshot or concise reproduction for UI changes, the commands you ran and any unverified dependencies.

## Content workflow

1. Use only fictional names and reserved .example or .test domains for simulations. Do not include real messages, passwords, codes, banking details, live forms, executable attachments or operational attack steps. Link out only from reviewed resource records.
2. Write plain English and natural Bengali separated by a single tilde. Avoid literal tildes in copy. Keep titles distinct and explain why the critical evidence matters. Include a safe response and a recovery option when relevant.
3. Update lib/scenarios.ts, lib/academy.ts or lib/library.ts for source fixtures. The pipe-delimited starter rows have a fixed field order. The module maps them to typed documents. Preserve existing indexes and IDs or migrate references explicitly. Run tests after editing both languages.
4. In a deployed database, sign into /admin as an authorized editor. Choose a collection, then **New draft** or **Edit**. Start a new document with its own ID and draft status. There are field controls and a JSON view. Use **Validate and save**. Selecting draft or archived on a published record removes it from public results. This is a single current version per ID. Back up the previous configuration before editing.
5. Edit evidence, clues, actions, feedback and XP within the mission. Evidence indexes and answer indexes start at zero, before shuffling. Choose one of two decisions and a risk level. Use one or more unique proof indexes. Keep enough evidence visible to justify the decision and avoid questions requiring external investigation.
6. Check the linked mission, reference, level or case category. Review example safety, accessibility, Bengali meaning, dates and official links. Publish only after review. For daily assignments use a published, unlocked mission, reviewed flag and UTC date or rotation. Review child records again after modifying the parent mission. See [daily selection](docs/content-review.md).
7. Review member suggestions separately. The structured topic, medium and teaching goal are a brief. Mark accepted or rejected, write a separate safe bilingual item, publish it through the editor and then mark the suggestion published. Never automatically publish user input.

## Code changes

Prefer server-side rules for scoring and access. Extend the Zod contracts before adding client fields. Keep editorial answers out of catalog responses, rendered HTML and browser modules. Include negative tests for sensitive changes. Run Prettier on touched source files. Never commit secrets, .env.local, build output or test database files. Report security concerns privately to repository maintainers rather than posting sensitive details in an issue.
