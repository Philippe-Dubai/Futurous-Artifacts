# Futurous Design Standards

**Official design guidelines for all Futurous artifacts and templates.**

These standards ensure professional, consistent presentation across all strategic analyses. Based on consulting best practices (BCG, McKinsey) adapted for Futurous' Techno-Humanist methodology.

---

## 📐 Core Principles

### 1. Action Titles
**Rule:** Every slide/section title must be a conclusion, never a description.

❌ **Wrong:** "Quarterly Financial Results"  
✅ **Right:** "Revenue growth of 12% in Q3 is driven entirely by enterprise segment expansion"

**Why:** Someone reading only titles must understand 100% of the story. Titles drive conclusions; details support them.

---

### 2. Minto Pyramid Structure
**Flow:** Conclusion → Key Arguments → Supporting Data

```
         Conclusion (Title)
              |
       /------+------\
    Arg 1   Arg 2   Arg 3
      |       |       |
   Data    Data    Data
```

**Application:**
- Top: What's true (the conclusion)
- Middle: Why it's true (3 key reasons max)
- Bottom: Proof (data, citations, evidence)

---

### 3. Data-to-Ink Ratio
**Rule:** Every pixel must serve data. Remove all decorative elements.

❌ **Avoid:** 3D effects, shadows, gradient backgrounds, heavy borders, gridlines, chart legends duplicating axis labels

✅ **Use:** Clean lines, high contrast, minimal color, direct labeling

---

### 4. Palette: Three Roles Only

| Role | Color | Usage | % of Design |
|------|-------|-------|-------------|
| **Dominant** | #C4A574 (Futurous Gold) OR #1a1a1a (Black) | Main structure, text, borders | 70-80% |
| **Neutral** | #ffffff (White) OR #f5f5f5 (Light Grey) | Backgrounds, breathing room | 15-25% |
| **Accent/Laser** | #d94a38 (Red) OR #2ecc71 (Green) | One key datapoint per slide | <5% |

**Rule:** Never use more than 3 distinct colors per page. Accent color appears exactly once or twice maximum.

---

### 5. Typography

#### Primary Font: Calibri
```
Fallback: -apple-system, BlinkMacSystemFont, sans-serif
```

#### Size Hierarchy

| Level | Size | Weight | Usage |
|-------|------|--------|-------|
| H1 | 28-32px | Bold (700) | Page titles, main conclusions |
| H2 | 18-20px | SemiBold (600) | Section titles |
| H3 | 14-16px | SemiBold (600) | Subsection titles |
| Body | 12-13px | Regular (400) | Paragraph text, labels |
| Caption | 10-11px | Regular (400) | Source citations, footnotes |

#### Rules
- Never mix serif and sans-serif on same page (exception: H1 can be serif for authority)
- Line height: 1.5-1.8 (generous spacing for readability)
- Text alignment: Left-aligned for body, centered for titles only
- No text shadows, no unusual letter-spacing

---

### 6. Marges Respirantes (Breathing Margins)

**Rule:** Minimum 40px padding on all sides.

| Element | Top/Bottom | Left/Right |
|---------|-----------|-----------|
| Page margin | 40px | 40px |
| Section padding | 24px | 24px |
| Card/Box padding | 16px-20px | 16px-20px |
| Within text | 1.5x line-height | — |

**Why:** White space is not wasted space. It's reading comfort and allows room for annotations if printed.

---

### 7. Tableaux Épurés (Clean Tables)

❌ **Avoid:**
- Vertical gridlines (distract, not helpful)
- Heavy borders
- Alternating row colors (unless contrast ratio >4.5:1)
- Centered data (harder to scan)

✅ **Use:**
- Fine horizontal lines only (1px, light grey)
- Slightly heavier line above header row
- Left-aligned text, right-aligned numbers
- Light grey header background (#f5f5f5)
- Simple font-weight distinction (header: bold, body: regular)

**Example:**
```
_______________________________________________
Category          | Q3 2025  | Q3 2026  | Change
───────────────────────────────────────────────
Revenue (€M)      |  142.3   |  159.7   |  +12%
Margin %          |   18.2   |   19.5   |  +1.3
───────────────────────────────────────────────
```

---

### 8. Callouts & Emphasis Blocks

**Structure:** Light background + colored left border

```
┌─ (4px solid gold)
│ [Light grey background #f5f5f5]
│
│ Key insight or alert text here
│ (12px, regular weight)
│
└──────────────────────────
```

**Usage:**
- Highlight critical findings
- Emphasize quotes or decisions
- Flag risks or opportunities

**Colors for border:** Match accent color or dominant theme color

---

### 9. Interactive Elements (React/HTML)

#### Buttons
- **Padding:** 10-12px vertical, 16-20px horizontal
- **Font:** 12-13px, semibold
- **State:** Normal → Hover (opacity 0.9) → Active (darker shade)
- **Border-radius:** 3px (minimal, not rounded)
- **No gradients or shadows**

#### Links
- **Color:** Gold (#C4A574) or accent color, never bright blue
- **Underline:** On hover only
- **Font-weight:** Regular (not bold)

#### Forms
- **Border:** 1px light grey (#e0e0e0)
- **Focus state:** Gold border, no shadow
- **Label:** 11px, semibold, above field
- **Padding:** 12px inside fields

---

## 🎨 Futurous Color Palette

```
Primary Colors:
  Gold (Dominant):    #C4A574   RGB(196, 165, 116)
  Black (Text):       #1a1a1a   RGB(26, 26, 26)

Secondary Colors:
  White (Background): #ffffff   RGB(255, 255, 255)
  Light Grey:         #f5f5f5   RGB(245, 245, 245)
  Dark Grey (Text):   #4a4a4a   RGB(74, 74, 74)

Accent Colors:
  Red (Alert):        #d94a38   RGB(217, 74, 56)
  Green (Success):    #2ecc71   RGB(46, 204, 113)

Do Not Use:
  Pure black (#000000) — too aggressive
  Pure white on grey — insufficient contrast
  More than 3 colors per page
```

---

## ✅ Checklist: Design Review

Before publishing any artifact:

- [ ] **Title is an action/conclusion, not description**
- [ ] **Structure follows Minto: conclusion → 3 args → data**
- [ ] **Every pixel serves the story (no decoration)**
- [ ] **Color palette: ≤3 colors, accent used <5%**
- [ ] **Typography: Calibri, proper hierarchy (H1-Caption)**
- [ ] **40px margins on all sides**
- [ ] **Tables: horizontal lines only, no vertical**
- [ ] **Callouts: light background + colored left border**
- [ ] **All text readable at 100% zoom**
- [ ] **Contrast ratio ≥4.5:1 for body text**
- [ ] **No shadows, gradients, 3D effects**
- [ ] **Logo (Futurous) positioned top-right**
- [ ] **Source citations in caption size (10-11px)**

---

## 📏 Responsive Design

All templates work across:
- **Desktop:** 1920px+
- **Tablet:** 768px-1024px
- **Mobile:** 320px+ (optional - consulting docs usually desktop-first)

**Rule:** Text never smaller than 12px on any device.

---

## 🔄 Evolution & Updates

This document is living. Updates trigger minor version bumps in templates.

**Last Updated:** May 2026
**Next Review:** Q4 2026

---

## 📞 Questions?

Standards questions? Reach out to: philippe@futurous-academy.org

---

**Remember:** Design is not decoration. Every element earns its place by advancing the story.
