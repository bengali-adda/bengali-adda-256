# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

This repo is the website for **Bengali Adda · বাঙালি আড্ডা (Bengali Welfare Society)**, a community organization. Right now it holds only the design system. There is no application code, build tooling, package manager, linter or test suite yet, so there are no build, lint or test commands. When a stack is chosen, add its commands here.

- `DESIGN.md` is the source of truth for the visual design: tokens, typography, motifs, layout, components, accessibility and voice. Read it before building or styling any page.
- `brand/logo.jpg` is the logo and the brand source: every color in `DESIGN.md` was sampled from it. Its gold background is baked in, so there is no transparent version yet.
- The license is the Unlicense (public domain).

## Design rules that are easy to get wrong

The full detail is in `DESIGN.md`. These are the rules that most often trip up an implementation:

- **Use the tokens, not raw hex.** The CSS custom properties in `DESIGN.md` §2.3 (core, festive and semantic) are the contract. Components should use semantic tokens (`--bg`, `--surface`, `--text`, `--heading`, `--link`, `--border`, `--focus`) so the optional dark mode (§2.4, a role swap onto maroon) keeps working.
- **"Traditional frame, joyful centre."** Structure and chrome stay maroon, gold and cream. Festive accents are about 10% of the page, one per component, never as text on cream or gold, and never for ornament. Ornament is always maroon on gold or gold on maroon.
- **Contrast exceptions (§8):** `--festive-red` on maroon is decorative only. `--festive-magenta` on maroon is for large text or UI only. `--gold` on cream is never used for text. Festive color alone must not carry meaning, so add a label or icon.
- **The site is bilingual.** Mark Bengali passages with `lang="bn"`, because the `:lang(bn)` rule swaps the font stacks (Noto Serif Bengali / Hind Siliguri). Bengali body text gets line-height 1.7 and 17px. Never apply uppercase or letter-spacing to Bengali text, because it breaks conjuncts.
- **Motion:** the mandala rotation (hero only, 60s or more per turn) and any other animation must stop under `prefers-reduced-motion`.
- **Accessibility basics:** a 3px cyan focus outline with a 2px offset, tap targets of at least 44×44px, `aria-hidden="true"` on ornament SVGs, and the logo alt text given in §8.
- **Layout:** mobile first, with breakpoints at 480, 768, 1024 and 1280px. Max width is 1200px and reading width is 68ch. Pills and buttons use a 999px radius and cards use 8px. §5 gives a suggested home page section order.
