# Petreach Brand Kit v1.0
> Locked June 2026 — Single source of truth for all visual design

## Color Palette

### Primary
| Color | Hex | Usage |
|-------|-----|-------|
| **Forest Green** | `#43623D` | Hero sections, primary backgrounds, nav buttons, IG tips/announcement posts |
| **Lime** | `#C8F169` | CTAs, buttons, highlights, badges, text on dark. **NEVER as a background.** |

### Secondary
| Color | Hex | Usage |
|-------|-----|-------|
| **Royal Blue** | `#3B5AE6` | Secondary sections, IG engagement posts |
| **Purple** | `#655CBC` | Tertiary sections, IG quote posts, pro/premium features |

### Neutrals
| Color | Hex | Usage |
|-------|-----|-------|
| **White** | `#FFFFFF` | Base background everywhere, cards, IG quote posts |
| **Dark** | `#1A1A1A` | Body text on white, footer background |

## Typography

| Role | Font | Weight | Example |
|------|------|--------|---------|
| Headlines | DM Sans | 800 | "Pet Sitters Wanted" |
| Body text | Inter | 500 | Descriptions, paragraphs |
| Labels | Inter | 700, ALL CAPS | "PET CARE TIPS" |
| Quotes | DM Sans | 600, Italic | "I show up for tail wags..." |
| CTA buttons | Inter/DM Sans | 700-800 | "Get Started Free" |

**Only these two fonts. No exceptions.**

## Button Styles

| Context | Background | Text Color |
|---------|-----------|------------|
| On dark (forest/blue/purple) | `#C8F169` Lime | `#2a3e26` Dark green |
| On white | `#43623D` Forest | `#C8F169` Lime |
| Secondary on white | `#1A1A1A` Black | `#FFFFFF` White |

All buttons: `border-radius: 100px` (pill shape).

## Instagram Templates

| Template | File | Background | Use For |
|----------|------|-----------|---------|
| Tips | `template-tips.html` | Forest `#43623D` | Educational content, how-tos, numbered lists |
| Quote | `template-quote.html` | Purple `#655CBC` | Inspiration, testimonials, motivational |
| Engagement | `template-engagement.html` | Blue `#3B5AE6` | Questions, polls, comment bait |
| Announcement | `template-announcement.html` | Forest `#43623D` | Launches, features, CTAs, promos |
| Beta Post | `ig-beta-post.html` | Forest `#43623D` | Recruiting beta sitters |

### IG Grid Pattern
```
[Forest] [White] [Blue] [White] [Purple] [White]
[Forest] [White] [Blue] [White] [Forest] [Purple]
```
- Forest green = most frequent (~40% of colored posts)
- Royal blue = second (~30%)
- Purple = third (~30%)
- White quote post between every colored post
- Never two of the same color adjacent

## Website Section Map

| Section | Background | Text | CTA |
|---------|-----------|------|-----|
| Hero | `#43623D` Forest | White + Lime label | Lime button |
| Features | `#FFFFFF` White | Dark | Forest button |
| Social proof | `#655CBC` Purple | White | Lime button |
| Setup/mid-CTA | `#3B5AE6` Blue | White + Lime headline | Lime button |
| Final CTA | `#43623D` Forest | Lime headline + White | Lime button |
| Footer | `#1A1A1A` Dark | White/Gray | — |

## Rules

### Do
- Use lime ONLY on dark backgrounds (forest, blue, purple)
- Keep IG text in center 75% safe zone
- One message per IG post
- DM Sans for headlines, Inter for body
- Forest green as the dominant IG color

### Don't
- Don't use lime as a background — it's an accent only
- Don't introduce new colors (no pink, orange, teal, maroon)
- Don't place text directly on photos without an overlay
- Don't use more than 2 font sizes per IG post
- Don't put two same-colored IG posts next to each other

---

All template files: `/petreach/marketing/`
Visual guide: `/petreach/marketing/brand-guide.html`
