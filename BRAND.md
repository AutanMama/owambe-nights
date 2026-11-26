# Owambe Nights brand guide

"Owambe" is the Yoruba word for a big, loud, well-dressed celebration. This product sells tickets to those nights in Lagos every December, so it should feel like the night itself: dark rooms, gold aso-oke and gele, big posters on the street. It should not look like a ticketing back office.

## Principles

1. **After dark by default.** The site opens in dark mode. Light mode exists for daytime reading, not as the main look.
2. **Gold is the party.** One accent colour, taken from aso-oke and gele. It marks what you can act on and what you've chosen.
3. **Posters, not cards.** Big condensed type and full-bleed photography carry the energy. The UI around them stays quiet.
4. **Motion with a reason.** Things move when they arrive, when you choose, or when you scroll. Nothing loops for decoration, except the date ticker.

## Colour

Every colour is a token in `src/styles/index.css`. Components never use raw hex values.

| Token       | Dark      | Light     | Use                                         |
| ----------- | --------- | --------- | ------------------------------------------- |
| `bg`        | `#0D0C0B` | `#FAFAF8` | Page background                             |
| `surface`   | `#171513` | `#FFFFFF` | Panels, sheets                              |
| `sunk`      | `#211E1B` | `#F0EEEA` | Inputs, empty seats, placeholders           |
| `line`      | `#2E2A26` | `#E3DFD8` | Borders and dividers                        |
| `ink`       | `#F4EFE7` | `#12110F` | Main text                                   |
| `muted`     | `#A69E94` | `#5E5850` | Supporting text                             |
| `gold`      | `#E9B53B` | `#E9B53B` | Buttons, selected tables, highlights (fill) |
| `gold-text` | `#E9B53B` | `#8A6100` | Gold used as text                           |
| `on-gold`   | `#12110F` | `#12110F` | Text on gold, in both themes                |
| `danger`    | `#FF6B4F` | `#C2361C` | Errors, "almost sold out"                   |

### Contrast (WCAG 2.1)

| Pair                         | Ratio | Level |
| ---------------------------- | ----- | ----- |
| dark: ink on bg              | 17.1  | AAA   |
| dark: muted on surface       | 6.89  | AA    |
| dark: gold on bg             | 10.4  | AAA   |
| dark: danger on surface      | 6.48  | AA    |
| light: ink on bg             | 18.1  | AAA   |
| light: muted on bg           | 6.73  | AA    |
| light: gold-text on bg       | 5.30  | AA    |
| light: danger on bg          | 5.24  | AA    |
| on-gold on gold (button)     | 10.0  | AAA   |

## Type

- **Display:** Big Shoulders Display at weight 800, uppercase, with tight line height. It's tall and condensed, like event posters pasted on Lagos walls.
- **Body:** Hanken Grotesk, chosen because it stays readable at small sizes on a dark background.
- Eyebrow labels (dates, venues) use 12px uppercase with wide tracking.

## Logo

A gold ring with a dot (a spotlight seen from above), beside the wordmark set in the display face.

## Photography

- Real people dressed for the night: gele, aso-ebi, agbada. Crowds and stage light for concerts.
- Photos go full-bleed or in tall poster crops (4:5). Text on photos always sits on a dark gradient.
- Photo heroes stay dark in both themes: the section carries the `dark` class, so its tokens switch to the dark set and the night photography reads the same in light mode.
- QR codes are always near-black on white, whatever the theme, so any scanner at the door can read them.

## Motion

- Entrances: 600–900ms, expo ease-out, staggered by 60–80ms.
- Choices (selecting a table, adding tickets): springs, 200–300ms.
- Scroll: hero parallax and section reveals, using `useScroll` and `whileInView`.
- Respects `prefers-reduced-motion`.
