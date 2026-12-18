# 14. Font decision

The brief: a typeface that feels distinct and memorable, not the usual default. This file explains the honest position on the v1 pairing, the shortlist, and how to decide by looking rather than guessing.

## 1. Honest assessment of the v1 pairing

Newsreader plus IBM Plex Sans is competent, readable and free. It is also a very common choice in recent editorial-style sites and in AI-generated designs (our judgement, not a measured statistic). It is a safe baseline, not the "this is different" font. Instrument Serif and Fraunces share some of this familiarity today.

A font alone will not make a site feel premium. What produces the feeling is scale contrast, tight tracking on large type, disciplined spacing, and a small number of well-set moments. But the display face is the single most visible brand decision, so it deserves a proper test.

## 2. Selection criteria (all must pass)

1. **Character:** recognisable at 60px+ in a light or regular weight; not trendy-quirky; suits an advisory and investment firm.
2. **Latin Extended coverage, including Yoruba.** The current site title is in Yoruba (it appears to read "Ojúse láti dáàbò bò"; CDE should confirm the wording and whether it stays), and Nigerian names and place names use accented and dotted letters (for example ẹ, ọ, ṣ). The font must contain Latin Extended Additional glyphs, and `next/font` needs the `latin-ext` subset. Test the sentence with these letters in every candidate. Observed in our style tile: with only the `latin` subset of IBM Plex Sans loaded, the dotted letters fell back to a system font, so `latin-ext` is required.
3. **Numerals:** lining and tabular figures available, readable at stat size.
4. **Weights and italics:** a light or regular for display plus an italic for emphasis.
5. **Variable file** or a small number of static files (performance).
6. **Licence:** free for commercial web use with self-hosting, or an explicit purchase by CDE.
7. **Pairs well** with a quiet body face (test with IBM Plex Sans, then alternatives).

## 3. Shortlist

| Direction | Display face | Source and licence | What it offers | Watch for |
|---|---|---|---|---|
| **A. Fontshare serif** | **Gambarino** (display companion to Gambetta) | Fontshare, Indian Type Foundry free licence | Gambetta: variable, one weight axis, wide proportions, slight contrast, wedge-shaped terminals, designed by Paul Troppmair; the source recommends its companion Gambarino (narrower, sharper) for larger display text [verified: Pimp My Type] | Check lining numerals, italic, Latin Extended coverage |
| **B. Fontshare serif** | **Sentient** | Fontshare, same licence | Contemporary serif with warmth; listed among Fontshare's serif families [verified listing] | Check coverage and weights |
| **C. Fontshare display** | **Boska** | Fontshare | Characterful display serif; listed among display fonts [verified listing] | May be too expressive for body-adjacent use |
| **D. Google serif** | **Fraunces** (variable: optical size, weight, SOFT and WONK axes) | Google Fonts, SIL OFL | Described by Google as a display "Old Style" soft-serif [verified: Google Fonts page metadata] | Can read playful; for finance keep SOFT and WONK low |
| **E. Baseline** | Newsreader | Google Fonts, SIL OFL | Already specified; reliable | Familiar |
| **F. Paid, for CDE to decide** | Examples: PP Editorial New, GT Sectra, Canela, Tiempos | Commercial foundries | Most distinctive and ownable; premium brands use faces like these | Licence cost and web-font terms must be checked directly with each foundry; nothing about price or terms was verified |

Fontshare licence: a secondary source summarises the ITF Free Font License as allowing commercial and web use with self-hosted WOFF2, and forbidding resale and redistribution of the files. [verified: summary by Made Good Designs; read the licence on Fontshare itself before launch]

Body and label faces to test with them: IBM Plex Sans and IBM Plex Mono (v1 choice); alternatives on Fontshare that are widely used and worth a look: General Sans, Switzer, Satoshi (listed from our own knowledge; confirm availability and licence on the site).

## 4. How to decide: the type test

Build a `/design/type-test` route (noindex) that renders the same real CDE content in each candidate stack, at 360px and 1440px side by side:

1. Home headline at display size (two lines), light and regular.
2. A section heading, the lead paragraph and a body paragraph.
3. A stat figure ("3.02" and "US$3.02 billion") in the display face and in the mono label.
4. The Yoruba title line and three Nigerian names with dotted letters.
5. A blockquote with curly quotes, and a 6-row table of figures.
6. A dark-band version (paper text on ink).
7. A line from an article with a long compound heading to see balance and rag.

Score each stack 1 to 5 on: distinctiveness, legibility at body size, numerals, dark-band comfort, Yoruba coverage, file weight. Choose by looking; show the director two finalists on a real phone and a laptop.

Because fonts are tokens (`--font-display`, `--font-sans`, `--font-mono` in `styles/tokens.css`), swapping is a two-line change plus the `next/font` import. Do not hard-code a family name anywhere else.

## 5. Recommendation (to be confirmed by the test)

- Run the test with **A (Gambarino), B (Sentient), D (Fraunces, restrained settings) and E (Newsreader)** against IBM Plex Sans body.
- Expected outcome (a prediction, not a result): A or B gives the "different" feel at zero font cost. If the director wants an unmistakably ownable face, present one paid option (F) as a later upgrade.
- Whatever wins, keep the rules in docs/01: light weights only at large size, never bold headlines, tabular figures, real italics.

## 6. Implementation notes

- Google fonts: `next/font/google` as in docs/01.
- Fontshare fonts: download WOFF2 from Fontshare, place in `public/fonts/` or `app/fonts/`, load with `next/font/local`, set `display: "swap"` and `adjustFontFallback`; keep the licence file in the repo.
- Subsets: include `latin` and `latin-ext`. If using local files, confirm the WOFF2 includes the Latin Extended glyphs; if not, choose a different face or a companion for those characters.
- Preload only the display face and the body regular weight.
- After choosing, update `docs/01-typography.md` (scale tweaks: larger faces may need a slightly smaller display size or different tracking) and re-check line lengths and contrast.
