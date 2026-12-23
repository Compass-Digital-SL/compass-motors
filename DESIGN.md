# Design

**Direction.** An exhibition floor for cars, not a classifieds page. Large photographs, wide lettering like a badge on a boot lid, and one tool that listing sites lack: true size.

## Signature: everything on one ruler

Each vehicle has a side view drawn from its published length, height and wheelbase. All drawings share one scale in metres, so a longer car is longer on screen.

- **Hero strip**: four vehicles with their length and price.
- **Know what fits**: the categories, lined up by size.
- **Vehicle page**: the vehicle on a ruler, with its dimensions.
- **Comparison**: up to three outlines laid over each other from the same start line.

The drawings are simplified profiles, not technical drawings. Never stretch one to fill a space: the scale is the point. Code: `src/lib/drawing.ts`.

## Colour

| Token | Hex | Use |
|---|---|---|
| graphite | `#151719` | Header, dark sections, text on ivory |
| charcoal | `#222629` | Fields and panels on dark |
| ivory | `#F4F1EA` | Page ground, text on dark |
| silver | `#B9BEC2` | Secondary text and drawings on dark |
| red | `#D92D35` | Main action, available status, measuring lines, current item |
| grey | `#777E83` | Lines and icons |

Red is for action and measurement, never decoration or body text. Grey is 3.6:1 on ivory, too weak for small text, so `--ink-soft` (`#545B60`) does that job.

## Type

- **Anybody**, 800, stretched wide: headlines, prices and vehicle names. Page headlines are uppercase.
- **Hanken Grotesk**: everything else.

Both are self-hosted. Figures in prices and tables use tabular numerals.

## Layout

- Square corners, thin rules, no card boxes or shadows. The comparison tray is the exception, because it floats.
- Light and dark sections alternate by content, not by rhythm.
- The lead vehicle takes two thirds of the screen. The others form an uneven grid.
- Numbers mark the four buying steps only, because those are a real sequence.
- On phones, filters move to a drawer, the hero actions stack and the logo sets on two lines.

## Motion

Photos open with one wipe, drawings and drawers slide in, and that is all. With reduced motion set, everything appears in place.

## Writing

Plain and specific. A button says what will happen, and its result uses the same words. Estimates are called estimates. When a fact is missing, the page says so.

## Quality floor

Text contrast meets WCAG AA. Everything works by keyboard with a visible focus ring. Status is shown in words as well as colour. No page scrolls sideways from 320 px up; only the marked strips, the gallery and the comparison table scroll.
