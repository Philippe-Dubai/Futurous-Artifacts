# Prospective Analysis Template

**Strategic framework for futures analysis: trends, scenarios, impacts, and transition levers.**

Version: **2.1** | Status: **Stable** | Code Size: **12.4 KB**

---

## Overview

The Prospective Analysis template structures complex future analysis into four digestible sections:

1. **State of Play (I)** — Current trends converging on the issue
2. **Scenarios (II)** — Multiple futures at 5-15 year horizons with probabilities
3. **Stakeholder Impacts (III)** — How key actors are affected
4. **Transition Levers (IV)** — Actionable recommendations by timeline

This template embodies Futurous' **Minto Pyramid** structure: conclusions first, arguments second, data third.

---

## When to Use

✅ **Perfect for:**
- Strategic foresight on technology disruption (AI, blockchain, metaverse)
- Scenario planning for emerging regulatory frameworks
- Disruption analysis for sport or mega-events
- Long-term strategy for organizations facing transformation
- Board-level communications on future risks/opportunities

❌ **Not ideal for:**
- Short-term operational planning
- Tactical business decisions
- Reporting on past events
- High-speed market analysis

---

## Structure & Contents

### Section I: State of the Art
**Purpose:** Establish baseline. Show what's already changing.

- **3 converging trends** (max) with current evidence
- Each trend: title, description, supporting data point
- Data points: %growth, market size, adoption rate, timeline

**Example:**
```
Trend 1: Automation of Talent Scouting
  "AI algorithms now replace 85% of manual scouting work"
  Data: €2.3B global market, +340% since 2021
```

---

### Section II: Three Scenarios
**Purpose:** Expand thinking beyond "base case." Show bifurcation points.

**Structure:**
- **Scenario A:** Accelerating disruption (35% probability)
  - Trend: AI-Driven Sport Economies
  - Markers: 3-4 key developments
  
- **Scenario B:** Regulatory constraint (45% probability)
  - Trend: State encadrement
  - Markers: 3-4 key developments
  
- **Scenario C:** Coexistence (20% probability)
  - Trend: Parallel ecosystems
  - Markers: 3-4 key developments

**Golden Rule:** Probabilities must sum to 100%. Include minority scenario (even if 10%).

---

### Section III: Stakeholder Impact Matrix
**Purpose:** Make futures personal. Show who wins, who loses.

**Format:**
| Stakeholder | Impact Level | What's Changing | Recommendation |
|---|---|---|---|
| Clubs | 🔴 Critical | $50M transformation costs required | Partner with tech providers |
| Athletes | 🟢 Opportunity | New direct-to-fan revenue channels | Protect IP rights |

**Impact Levels:**
- 🔴 Critical (disrupts business model)
- 🟡 Moderate (adaptation required)
- 🟢 Positive (new opportunities)

---

### Section IV: Transition Levers
**Purpose:** Bridge from analysis to action. Create roadmap.

**Format:**
| Lever | Timeline | Priority | Specific Action |
|---|---|---|---|
| Governance Data | 3-6 months | 🔴 URGENT | Form stakeholder committee |
| Talent Hybridization | 6-12 months | 🟡 MEDIUM | Pilot AI-human scout program |
| Narrative Strategy | Ongoing | 🟢 PERMANENT | Define public messaging |

**Timeline Bands:**
- 🔴 **Urgent:** 3-6 months (now)
- 🟡 **Medium:** 6-12 months (within year)
- 🟢 **Ongoing:** Permanent (continuous evolution)

---

## How to Customize

### For Your Project

1. **Replace the title:**
   ```
   Change: "L'impact de l'IA sur les modèles économiques du sport"
   To: "Your conclusion about your topic"
   ```

2. **Update Section I (Trends):**
   - Identify 3 major forces changing your domain
   - Add recent evidence (2024-2026)
   - Include percentages/metrics

3. **Develop Section II (Scenarios):**
   - Think about bifurcation points (regulatory decisions, tech breakthroughs)
   - Assign probabilities based on expert judgment (they needn't be scientific)
   - Make scenarios plausible and distinct

4. **Map Section III (Impacts):**
   - List all major stakeholders
   - Assess how each is affected
   - Note winners and losers explicitly

5. **Identify Section IV (Levers):**
   - Extract 3-5 key actions
   - Assign timelines realistically
   - Make them specific, not vague

---

## Design Principles

✅ **This template uses:**
- **Action Titles:** Every section title is a conclusion, not a heading
- **Minto Pyramid:** Conclusion → 3 arguments → data
- **Data-to-Ink Ratio:** Zero decorative elements
- **Palette:** 3 colors max (Futurous gold + black + grey)
- **Margins:** 40px breathing room on all sides
- **Interactive sections:** Click to expand/collapse

---

## Output Quality

**A strong analysis:**
- Reads like a 2-3 minute story (not a 30-page report)
- Someone skimming titles understands 80% of the argument
- Data supports conclusions, not the reverse
- Scenarios feel plausible, not science fiction
- Recommendations are actionable within stated timelines

**Red flags:**
- ❌ Too many trends (stick to 3)
- ❌ Scenarios that are duplicates of each other
- ❌ Vague recommendations ("improve governance")
- ❌ Probabilities that don't sum to 100%
- ❌ No data points to support trends

---

## Examples & Use Cases

### Case Study: AI in Sport Economics (2026)
**Scenario Output:**
- Scenario A (35%): Acceleration → AI-first clubs dominate
- Scenario B (45%): Regulation → EU AI Act caps disruption
- Scenario C (20%): Coexistence → Traditional + Digital ecosystems split

**Actionable Insights:**
- Clubs need AI capability by 2028 (Lever 1)
- Athletes must own their image data (Lever 2)
- Regulatory clarity needed within 12 months (Lever 3)

### Case Study: Belgrade 2027 Expo Governance
**Scenario Output:**
- Scenario A (40%): Decentralized delivery → city-level ownership
- Scenario B (45%): Enhanced coordination → federal oversight
- Scenario C (15%): International consortium → multinational partners

---

## Technical Specs

**Built with:**
- React 18+ (functional components, hooks)
- Vanilla CSS + Calibri typography
- Collapsible sections (state-driven interactivity)
- SVG for any data visualization

**File Size:** 12.4 KB

**Browser Support:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Integration

### In Claude.ai
```
"Create a prospective analysis on [topic] using the Futurous Prospective Analysis v2.1 template"
```

### In React Apps
```javascript
import AnalysePerspective from './templates/prospective-analysis/PROSPECTIVE_ANALYSIS.jsx'

export default function MyApp() {
  return <AnalysePerspective data={myData} theme="futurous" />
}
```

### Standalone (HTML)
Copy/paste the JSX into an HTML file with React CDN:
```html
<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
```

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| **2.1** | 2026-05-20 | Added Transition Levers, improved data viz |
| 2.0 | 2026-05-10 | Minto pyramid restructure |
| 1.5 | 2026-04-15 | Initial release |

---

## Tips for Success

1. **Start with the conclusion.** What's your "so what?" Write it first, then build evidence.

2. **Scenario probabilities:** Don't overthink. Use rule of thumb: one dominant (40-50%), one alternative (35-45%), one minority (10-20%).

3. **Data points matter.** Include specific numbers (€2.3B market, +340% growth, 28% adoption). Vague statements undermine credibility.

4. **Make stakeholder impacts visible.** Use emoji (🔴🟡🟢) to make severity clear at a glance.

5. **Transition levers are the payoff.** Don't waste the analysis—end with 3-5 concrete next steps.

---

## Troubleshooting

**Q: My scenarios feel too similar. How do I make them distinct?**
A: Identify the key bifurcation point (regulatory? technological? market?). Make Scenario B the opposite of Scenario A on that dimension.

**Q: Should I use 3 or 4 scenarios?**
A: Stick to 3. Four is decision fatigue. The rule: dominant + alternative + minority.

**Q: How far into the future?**
A: 5-15 years. Less than 5 = too operational. More than 15 = speculation becomes unreliable.

**Q: Can I use historical data?**
A: Yes, but frame it as "the last 5 years show X trend." Don't let past dominate future thinking.

---

## Support & Feedback

- Bug reports? Email: philippe@futurous-academy.org
- Suggestions for v2.2? Open a GitHub Issue
- Field case study? Share your use case

---

**Last Updated:** May 2026 | **Maintainer:** Futurous Academy
