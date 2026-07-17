# 16 · Accessible and inclusive AI

> **Outcome:** Build AI content and interfaces that people can perceive, operate, understand, and recover from across different abilities, devices, languages, and situations.

[← MCP and tools](15-mcp-and-tool-connections.md) · [Contents](../NAVIGATION.md) · [Next: Rights and governance →](17-rights-ethics-and-governance.md)

The [W3C Web Accessibility Initiative](https://www.w3.org/WAI/standards-guidelines/wcag/) states that WCAG applies to web interfaces including AI interfaces. Use the [WCAG 2.2 quick reference](https://www.w3.org/WAI/WCAG22/quickref/) for implementation guidance. This chapter is a practical starting point, not a conformance claim.

## Accessibility is part of correctness

If a generated interface works only with a mouse, a video has no captions, or an answer is an unreadable wall of text, the feature is incomplete. AI can accelerate accessible work and can reproduce inaccessible patterns at scale.

## Four questions

| Principle | Ask |
|---|---|
| perceivable | Can users get the information without seeing, hearing, or distinguishing color? |
| operable | Can people complete the task with keyboard, touch, voice, or assistive technology? |
| understandable | Are labels, instructions, errors, and AI uncertainty clear? |
| robust | Does semantic structure work across browsers and assistive tools? |

## AI chat interface checklist

- use real headings, lists, buttons, labels, and landmarks
- provide an accessible name for model/tool controls
- preserve keyboard focus when messages or dialogs update
- announce meaningful status without reading every token aloud
- offer a stop control for streaming/generation
- do not rely on color alone for confidence, warnings, or authorship
- keep user text distinct from model output
- make citations and tool actions keyboard accessible
- explain errors and recovery steps
- avoid forced time limits; allow extension where relevant
- let users copy/export in accessible text formats

## Generated interfaces

Ask coding agents for semantic behavior, not merely “make it accessible.” Include criteria:

```text
- Every control has a programmatic accessible name.
- The full flow works with keyboard only in a logical focus order.
- Form errors are tied to the relevant fields and explain recovery.
- Status changes are announced without moving focus unexpectedly.
- Text and interactive elements meet the project contrast target.
- At 200% zoom and a narrow viewport, content reflows without lost actions.
- Automated accessibility checks pass, followed by manual keyboard and screen-reader review.
```

Automated tools find some issues. Manual use is still necessary.

## Images

Write alt text for the image's purpose in context, not every visible detail.

- decorative image: empty alt text
- functional image: describe the action or destination
- informative image: communicate the key information
- complex chart/diagram: concise alt text plus a nearby data table or longer explanation
- image containing important text: provide the text as real text

Generated alt text must be checked against the actual image. Models can invent objects, identities, emotions, or text.

## Audio and video

- edit captions for speaker identity, timing, dialogue, and meaningful sounds
- provide a transcript
- describe visual information required to understand the content
- avoid flashing patterns and unnecessary rapid motion
- let users pause/stop motion and control playback
- keep speech intelligible over background audio
- never assume automatic captions are publication-ready

W3C provides practical guidance for [captions](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded) and [description of visual information](https://www.w3.org/WAI/media/av/description/).

## Plain language and cognitive access

- put the result or next action first
- use descriptive headings and short paragraphs
- define uncommon terms
- separate steps and show progress
- keep labels consistent
- avoid blame in error messages
- provide examples for unfamiliar inputs
- let users review and correct AI interpretation
- show important uncertainty without technical clutter

Plain language helps beginners, translators, distracted users, and experts working quickly.

## Language and culture

Translation is not localization. Test:

- names, dates, numbers, currency, address, and reading direction
- formal/informal tone
- examples and images across cultures
- text expansion and layout
- model quality in the actual language and dialect
- harmful stereotypes and different refusal/accuracy behavior

Use fluent reviewers for public or consequential material. Do not evaluate multilingual quality only by translating back into English.

## Inclusive evaluation

Include people and cases beyond the “default” user:

- keyboard-only and screen-reader flows
- zoom, high contrast, reduced motion, and narrow screens
- slow networks and older devices
- different reading levels and languages
- speech recognition with varied accents
- ambiguous names, non-Western formats, and assistive input
- users who decline AI personalization or memory

Compensate participants and avoid asking disabled users to repeatedly prove basic failures that standards already describe.

## Accessibility review prompt

```text
Review this interface against the supplied acceptance criteria and WCAG 2.2 guidance.
Prioritize blockers in the core user flow. Cite the component and observable failure.
Separate confirmed issues from checks that require keyboard, screen reader, zoom,
contrast, reduced-motion, or user testing. Do not claim compliance from code review alone.
```

## Definition of done

- [ ] semantic structure and accessible names are correct
- [ ] core path works without a mouse
- [ ] focus and dynamic updates behave predictably
- [ ] errors identify the problem and recovery
- [ ] contrast, zoom, reflow, and motion were checked
- [ ] media has reviewed text alternatives
- [ ] language is clear and localization needs are tested
- [ ] automated and manual checks ran
- [ ] people with relevant access needs were included where impact warrants it

[Next: Handle rights, disclosure, governance, and accountability →](17-rights-ethics-and-governance.md)
