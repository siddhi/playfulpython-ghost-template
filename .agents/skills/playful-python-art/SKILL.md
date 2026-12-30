---
name: playful-python-art
description: Create Playful Python SVG illustrations in the green and gold Sunday Review mockup style, with a spotted python by default. Use for article leads, course cards, newsletter art, mascot scenes and matching illustrations with or without the snake.
---

# Playful Python artwork

Open the [original mascot mockup](references/playfulpython_mascot.png) before drawing. Use it as the visual authority for every format. Produce one editable, self-contained SVG per requested illustration. Work from the theme root, three directories above this skill.

**Include a visible python in every illustration unless the user explicitly asks to omit it.** This includes lead images, abstract topics and requests that mention only a prop. Keep the green and gold palette even when the snake is omitted, unless the user requests different colors. Treat palette and mascot choices independently.

## Study the reference

Use these regions of the 1024 × 1536 mockup. Coordinates are pixel bounds from the top left. Inspect the closest pose and the prop treatment together. Leave page typography, dividers and controls outside the illustration.

| Scene | Left, top, right, bottom | What to borrow |
| --- | --- | --- |
| Masthead | 185, 10, 324, 176 | Tapered curl, smiling profile, glossy eye and irregular oval spots |
| Desktop lead | 5, 560, 630, 880 | Cream machinery, green screen, gold circuits and grounded desk shadows. Add the python leaning over the monitor by default. |
| Newsletter | 18, 898, 234, 1054 | Snake cradling an envelope, head peeking over the edge |
| Coding workshop | 18, 1185, 330, 1396 | Broad coil framing a laptop, gaze directed at the screen |
| Retrieval workshop | 350, 1185, 655, 1396 | Curious head above an open book, magnifier drawing attention to the page |
| Agents workshop | 687, 1182, 997, 1396 | Long S-curve weaving between linked cubes |

## Compose a new scene

Use 600 × 400 for courses and unspecified features, 1200 × 400 for leads, or the requested slot dimensions. Recompose wide scenes around a horizontal action. Keep the head large enough to read at thumbnail scale.

Choose one action that explains the topic. For generators, a coiled python could watch one gold ticket emerge from a green dispenser while the rest stay rolled up. For a snake-free version, make the emerging ticket the focal point. Use a new metaphor for each topic.

Give the python one continuous, tapering body, a rounded head, a bright eye with a tiny white catchlight, a curved smile and a small forked red tongue. Vary the size and angle of the gold spots around the curves. Show contact through overlaps, gaze and a shared ground shadow. Avoid detached mascot badges. Keep the face unobstructed.

## Draw the SVG

- Match the mockup's hand-inked print texture. Start with leaf green #85aa24, olive shadow #47641b, forest green #203f20 for screens and covers, golden yellow #ffca28 for spots and highlights, warm cream #fcf8ef and near-black ink #1b130f. Reserve red for tiny details such as the tongue or wax seal.
- Use rounded, slightly irregular contours about 3–5 units wide at 400 units high. Add finer curved hatching and sparse stippling clipped to the forms. Deepen shadows beneath coils and props with short broken horizontal strokes. Add a few ochre attention rays where helpful.
- Set width, height and a matching viewBox starting at 0 0. Keep the surrounding canvas transparent. Group paths by object and use local fragment references only. Avoid embedded bitmaps, scripts, external resources, gradients and blur. Use simple drawn glyphs for meaningful details.
- For SVG construction examples see [letter](../../../assets/letter.svg) and [python](../../../assets/python.svg). Follow the mockup for color, texture and proportions.

## Check and deliver

Save to the requested location or a new descriptive kebab-case filename under agent/artwork/. Preserve existing files unless asked to update them. Keep Ghost content and templates unchanged unless publishing or integration is requested.

Parse as XML and render with Chromium at native size and 300 px wide on cream and white. Inspect the actual pixels beside the reference. Fix clipped strokes, unintended joins, hatch seams, missing fills or details that disappear at thumbnail size. Check the green and gold balance and verify the python is present unless explicitly excluded. Check that the focal action still reads without the title. Return a link to the SVG, its dimensions and concise suggested alt text.


