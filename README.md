# Owambe Nights

Tickets and tables for the best of Lagos in December. Owambe Nights is an event booking front end: browse nine nights of owambes, concerts and parties, pick a table on a live floor plan, check out, and get a ticket with a scannable QR code.

> All events, venues and people are fictional. Data comes from a mock API with simulated network delay.

## Highlights

- **Interactive floor plan.** An SVG banquet hall with a stage, a dance floor and three tiers of tables. Sold tables are disabled, hovering shows a price tooltip, and tables can be filtered by tier. You can choose a table with a mouse, a touch screen or the keyboard (Tab, then Enter or Space).
- **Motion design.** Masked word reveals, scroll-linked parallax, a lookbook that scrolls sideways as you scroll down, a cursor-following event preview, a flip-digit countdown, and a ticket that springs in with a confetti burst. All of it respects `prefers-reduced-motion`.
- **Booking state.** Tickets and a table can be combined in one booking. The booking lives in a reducer and context, is saved to localStorage, and always belongs to a single event.
- **Real ticket.** A QR code, an `.ics` file you can add to any calendar, and a print view.
- **Lagos time everywhere.** Event times are stored with their UTC offset and always shown in Africa/Lagos time, wherever the visitor is.
- **Light and dark themes.** Dark is the default. Photo heroes keep their dark tokens in light mode so the night photography still reads.

## Tech

React 19 · Vite · Tailwind CSS v4 · Framer Motion · React Router · qrcode.react · Lucide icons

## Getting started

```bash
npm install
npm run dev
```

## Project structure

```
src/
  components/
    ui/        Shared pieces: Button, Photo, Reveal, SplitText, Stepper, TextField
    layout/    Header, footer, scroll handling, page transition
    home/      Hero, date ticker, featured countdown, event list, lookbook
    event/     Event hero, facts and lineup
    booking/   Floor plan, table panel, ticket picker, booking bar, order summary
    ticket/    Ticket card and confetti
  context/     Booking and theme state
  hooks/       Data loading and countdown
  lib/         Mock API, floor plan builder, formatting, validation, calendar export
  data/        Events, lineup and lookbook
  pages/       Route-level screens
  styles/      Design tokens and global styles
```

Design decisions (colour, type, motion) are documented in [BRAND.md](BRAND.md).

## Photo credits

Photography from [Unsplash](https://unsplash.com), used under the Unsplash License. Thanks to McFollis, Tope. A Asokere, Vishnu R Nair, Samuel Regan-Asante, 0xk, Yaw Afari, Vladyslav Tobolenko, Ani Augustine, Babarinde Tosin, Divine Effiong, Ato Aikins, Sunday Oludare and Boubacar Mohamed Touré.
