# 10 · AI media

> **Outcome:** Create stronger images, audio, and video through deliberate direction, repeatable workflows, and responsible review.

[← Benchmarks](09-benchmarks.md) · [Contents](../NAVIGATION.md) · [Next: Everyday workflows →](11-everyday-workflows.md)

## Treat generation as art direction

A useful media brief names the purpose, audience, subject, setting, composition, style, constraints, and destination. “Make it cool” pushes every decision onto the model.

```text
Purpose: Header image for a beginner guide to local AI.
Audience: Curious non-technical readers.
Subject: A compact computer beside a private notebook, connected by soft light.
Composition: Wide 16:9, subject on the right, clean space for title on the left.
Style: Editorial 3D illustration, calm dark navy, teal and violet accents.
Constraints: No logos, no readable text, no humanoid robot, no imitation artist style.
Output: 1600×900 web image with strong contrast at thumbnail size.
```

## Image workflow

1. Define the communication goal and final dimensions.
2. Create a contact sheet of distinct concepts, not tiny prompt variations.
3. Select composition before polishing texture and detail.
4. Iterate with one change at a time.
5. Use masks/reference images for controlled editing when available.
6. Check anatomy, hands, reflections, text, logos, product details, and cultural context.
7. Add real typography in a design tool when accuracy matters.
8. Export appropriate sizes and alt text.

### Prompt ingredients

`subject + action + environment + composition + camera/light + medium/style + palette + constraints + aspect ratio`

Use named artists only when you have a legitimate reason and rights context. Descriptive visual language is usually more controllable: “flat editorial shapes, coarse paper texture, limited cobalt and cream palette.”

## Voice and audio workflow

1. Write for speech: short sentences, contractions, breathing room.
2. Mark pronunciation, emphasis, pauses, and tone.
3. Generate short sections so mistakes are cheap to replace.
4. Listen at normal speed and on ordinary speakers/headphones.
5. Normalize levels, reduce distracting noise, and keep music under speech.
6. Provide captions/transcripts.
7. Obtain consent before cloning a voice and disclose synthetic media where appropriate.

Do not use a person's likeness or voice to mislead, impersonate, or bypass consent.

## Video workflow

AI video is more manageable as short shots than a single long request.

1. Write a one-sentence concept and audience promise.
2. Draft a beat sheet: hook, setup, value, proof, close.
3. Convert beats into shots with duration and purpose.
4. Lock character/product references and visual rules.
5. Generate short clips, then select and edit.
6. Add narration, captions, music, and graphics in a timeline editor.
7. Check continuity, physics, readable text, identities, and claims.
8. Export platform versions and review after compression.

### Shot prompt

```text
Shot: 4 seconds, wide establishing shot.
Action: A small desk lamp turns on beside a laptop as rain moves down the window.
Camera: Slow push-in, locked horizon, 35mm feel.
Lighting: Warm lamp against cool blue evening.
Continuity: Same walnut desk and green notebook as reference frame.
Avoid: Text, logos, camera shake, objects appearing or disappearing.
```

## Consistency techniques

- reuse a concise style bible
- keep subject reference images and approved seed/settings where supported
- describe invariant details identically
- generate neutral reference views before action scenes
- separate camera motion from subject motion
- edit around weak transitions instead of asking one clip to do everything
- maintain an asset manifest with prompt, model, version, license, and edit history

## Rights and authenticity checklist

- [ ] source/reference assets are licensed for this use
- [ ] real people consented to likeness/voice use
- [ ] output does not impersonate or fabricate endorsement
- [ ] logos, trademarks, and recognizable characters were reviewed
- [ ] factual visualizations are labeled and verified
- [ ] disclosure/watermark requirements are followed
- [ ] music, fonts, stock assets, and model output terms allow distribution
- [ ] project retains provenance notes

## Quality rubric

Score 1 to 5:

- communicates the intended idea in two seconds
- follows composition and format constraints
- remains consistent across assets/shots
- contains no distracting artifacts
- works at final size and compression
- meets accessibility needs
- has documented rights/provenance

Select with the rubric, not novelty alone.

[Next: Use AI for research, study, writing, and planning →](11-everyday-workflows.md)
