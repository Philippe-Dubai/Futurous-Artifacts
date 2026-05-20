# Complexity Dashboard Template

**Interactive stakeholder mapping with power-interest analysis and tension identification.**

Version: **1.2** | Status: **Stable** | Code Size: **18.7 KB**

---

## Overview

The Complexity Dashboard visualizes organizational ecosystems through four interconnected lenses:

1. **Actor Network** — Interactive visualization of 11+ stakeholders and their relationships
2. **Power-Interest Matrix** — Strategic engagement quadrants (Manage Closely / Keep Satisfied / Keep Informed / Monitor)
3. **Tension Analysis** — Critical conflict points between stakeholders
4. **Actor Deep-Dive** — Click any actor to understand their power, interests, and impact

This template operationalizes Futurous' **Complexity Management** framework: mapping non-linear stakeholder dynamics before they become crises.

---

## When to Use

✅ **Perfect for:**
- Mega-event governance (Belgrade 2027, future Olympics)
- Organizational transformation planning
- Multi-stakeholder ecosystem design (sport, infrastructure, digital)
- Regulatory landscape navigation
- Conflict prevention and resolution
- Board-level stakeholder communication

❌ **Not ideal for:**
- Simple bilateral negotiations
- Single-actor decisions
- Linear supply chains
- Projects with <5 stakeholders

---

## Core Concepts

### Power-Interest Matrix
**Standard framework adapted from project management:**

| Quadrant | Power | Interest | Strategy |
|----------|-------|----------|----------|
| **Manage Closely** | High | High | Deep engagement, co-creation |
| **Keep Satisfied** | High | Medium | Regular updates, maintain alignment |
| **Keep Informed** | Low | High | Listen, incorporate feedback |
| **Monitor** | Low | Medium | Minimal engagement, track signals |

**Example:**
- **IOC:** High power + High interest → **Manage Closely**
- **Athletes:** Low power + High interest → **Keep Informed**
- **Tech Platforms:** High power + Medium interest → **Keep Satisfied**

---

### Tension Identification
**Two intensity levels:**

🔴 **High Tension** (Dashed red line)
- Structural conflict between actors
- Win-lose dynamics
- Escalation risk
- Example: IOC vs Tech Platforms (narrative control)

🟡 **Medium Tension** (Orange line)
- Competing interests but negotiable
- Room for compromise
- Collaborative solutions possible
- Example: Governments vs Sponsors (regulation vs ROI)

---

### Actor Types
**Four categories color-coded:**

- 🔵 **Institution** (Blue) — Formal organizations (IOC, governments, leagues)
- 🔴 **Government** (Red) — Public sector actors
- 🟢 **Market** (Green) — Commercial players (sponsors, platforms, media)
- 🟠 **Civil Society** (Orange) — NGOs, unions, community groups

---

## Structure & Components

### 1. Network Visualization
**Interactive SVG canvas showing:**
- Node size = Power level (larger = more power)
- Node color = Actor type (category)
- Lines = Relationships (solid) and tensions (dashed)
- Click any node to expand details

**Interpretation:**
- Nodes clustered together = aligned interests
- Isolated nodes = potential outsiders/wildcards
- Dense tension lines = risk zones

### 2. Power-Interest Matrix
**Four-quadrant grid showing strategic engagement:**

Example layout (Belgrade 2027):
```
        HIGH INTEREST
            
MANAGE    │  ✅ Keep
CLOSELY   │  Satisfied
    ^     │
    │     │  
POWER└─────┘────────
    │  Monitor  │ Keep
    │           │ Informed
    ▼           
      LOW INTEREST
```

### 3. Tension Detail Cards
**For each critical tension, displays:**
- **Intensity:** High/Medium with color coding
- **Stakeholders:** Who's in conflict
- **Nature:** What they're fighting about
- **Risk:** Escalation potential
- **Mitigation:** Suggested intervention

### 4. Actor Deep-Dive
**Click any actor to see:**
- **Name & Type** (Institution/Government/Market/Civil Society)
- **Power Level:** 1-10 score
- **Interest Level:** 1-10 score
- **Description:** Their core concern/motivation
- **Key Relationships:** Who they connect to
- **Strategic Notes:** Engagement recommendations

---

## How to Customize

### Step 1: Identify Your Actors
List 8-15 key stakeholders in your ecosystem:

```
Organizations: (institution)
- IOC, National Governments, Sports Leagues

Market Players: (market)
- Sponsors, Tech Platforms, Broadcast Media, Agents

Civil Society: (civil-society)
- Athletes Unions, NGOs, Local Communities

Government: (government)
- Ministry of Sport, City Government
```

### Step 2: Map Power & Interest
For each actor, score 1-10:
- **Power:** How much influence do they have on decisions?
- **Interest:** How much do they care about the issue?

```
IOC:           Power 9, Interest 9 → MANAGE CLOSELY
Tech Platforms: Power 10, Interest 8 → KEEP SATISFIED
Athletes:      Power 4, Interest 10 → KEEP INFORMED
```

### Step 3: Identify Relationships
Draw connections between actors:
- Direct: X works with Y regularly
- Indirect: X influences Y through Z
- Conflictual: X and Y compete

### Step 4: Name Tensions
For each conflict, define:
- **Parties:** Who's in tension?
- **Intensity:** High or Medium?
- **Topic:** What's the core disagreement?
- **Escalation risk:** Could this blow up?

```
Tension 1 (HIGH):
  Parties: IOC ↔ Tech Platforms
  Topic: "Control of narrative"
  Risk: "IOC loses strategic relevance"
```

### Step 5: Engagement Strategy
Per Power-Interest quadrant, define approach:

| Quadrant | Approach |
|----------|----------|
| Manage Closely | Co-create solutions, align incentives, regular high-level meetings |
| Keep Satisfied | Regular updates, demonstrate value, maintain alignment |
| Keep Informed | Listen actively, incorporate feedback where possible |
| Monitor | Track signals, flag if interest/power shifts |

---

## Interpretation Guide

### What Strong Dashboard Looks Like

✅ **Network visualization is balanced:**
- No single "god node" controlling everything
- Some clustering (natural alliances)
- Clear tension zones but not fragmented

✅ **Power-Interest quadrants are distributed:**
- 1-3 in "Manage Closely" (strategic priorities)
- 2-4 in "Keep Satisfied" (maintain equilibrium)
- 2-3 in "Keep Informed" (voices to hear)
- Rest in "Monitor"

✅ **Tensions are named explicitly:**
- Not swept under the rug
- Manageable number (3-7 critical tensions)
- Clear escalation risks identified

---

### Red Flags

🚩 **One mega-powerful actor:**
- System is fragile, dependent on single player
- Recommendation: Diversify decision-making

🚩 **Too many high-power, high-interest actors:**
- Gridlock risk, hard to move forward
- Recommendation: Coalition-build strategically

🚩 **Actors with high interest but zero power:**
- Will become frustrated, may become disruptive
- Recommendation: Empower them or realign expectations

🚩 **Tensions that are "hidden":**
- They emerge later as crises
- Recommendation: Surface and address early

---

## Design & Interaction

### Visual Hierarchy
- **Node size:** Power (larger = more power)
- **Node color:** Type (institution/government/market/civil society)
- **Line style:** Solid = relationship, Dashed = tension
- **Line color:** Red (high tension) vs Orange (medium)

### Interaction
- **Hover:** Node highlights, connected lines brighten
- **Click:** Actor expands in detail panel (right side)
- **Zoom:** Controls to zoom in/out for large ecosystems
- **Filter:** (v1.3+) Filter by actor type or tension level

---

## Technical Specs

**Built with:**
- React 18+ (functional components, hooks)
- SVG for network visualization (scalable, performant)
- Vanilla CSS + Calibri typography
- No charting library dependencies

**File Size:** 18.7 KB

**Browser Support:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Performance:**
- Handles 20+ actors smoothly
- Interactive at 1920x1080 resolution
- Mobile responsive (stacked layout on tablets)

---

## Integration

### In Claude.ai
```
"Create a complexity dashboard for [your ecosystem] 
with [list of stakeholders] using the Futurous template"
```

### In React Apps
```javascript
import ComplexityDashboard from './templates/complexity-dashboard/COMPLEXITY_DASHBOARD.jsx'

export default function MyApp() {
  return <ComplexityDashboard 
    actors={myActors}
    tensions={myTensions}
    theme="futurous"
  />
}
```

---

## Real-World Example: Belgrade 2027

**11 Actors mapped:**
1. IOC (Institution: 9 power, 9 interest)
2. Serbian Government (Government: 8 power, 7 interest)
3. City of Belgrade (Government: 6 power, 8 interest)
4. Global Sponsors (Market: 7 power, 9 interest)
5. Tech Platforms (Market: 10 power, 8 interest)
6. Media (Market: 6 power, 8 interest)
7. Athletes (Civil Society: 5 power, 10 interest)
8. NGOs (Civil Society: 4 power, 7 interest)
9. Local Communities (Civil Society: 3 power, 6 interest)
10. Tech Ecosystem (Market: 5 power, 6 interest)
11. International Broadcasters (Market: 6 power, 8 interest)

**5 Critical Tensions:**
1. 🔴 IOC vs Tech Platforms (narrative control)
2. 🟡 Sponsors vs Regulation (ROI vs compliance)
3. 🟡 Athletes vs IOC (data ownership)
4. 🔴 Belgrade Gov vs IOC (cost + legacy)
5. 🟡 Media vs Tech Platforms (audience fragmentation)

**Engagement Strategy:**
- **Manage Closely:** IOC, Sponsors, Tech Platforms, Serbian Gov
- **Keep Satisfied:** International Broadcasters, NGOs
- **Keep Informed:** Athletes, Local Communities
- **Monitor:** Media, Tech Ecosystem

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| **1.2** | 2026-05-20 | Interactive nodes, tension colors, zoom controls |
| 1.0 | 2026-04-20 | Initial release: 11 actors, 5 tensions, matrix |

---

## Tips for Success

1. **Start with power assessment.** Ask: "Who can actually make decisions?" Not who should, but who can.

2. **Interest isn't binary.** Use the 1-10 scale. Interest varies by dimension (financial vs reputational vs political).

3. **Tensions require names.** "Conflict" is too vague. Be specific: "IOC losing narrative control to platforms" is actionable.

4. **Update quarterly.** Ecosystems shift. Tensions that were manageable can escalate. Keep the dashboard current.

5. **Use for planning.** Don't just analyze—use the dashboard to guide stakeholder engagement strategy.

---

## Troubleshooting

**Q: My network looks like spaghetti—too many lines.**
A: Either you have too many actors (reduce to 10-12 key players) or too many relationships (show only direct, meaningful connections).

**Q: All actors seem equally powerful.**
A: Recalibrate power scale. Think: "Who can veto key decisions?" or "Who controls budget?" Those are high power.

**Q: I see 15 tensions, which ones matter?**
A: Focus on high-intensity tensions and those involving "Manage Closely" actors. Medium tensions with low-power actors can wait.

**Q: How often should I update?**
A: For mega-events, every 3 months. For ongoing governance, quarterly. After major decisions, immediately.

---

## Support & Feedback

- Bug reports? Email: philippe@futurous-academy.org
- Suggestions for v1.3? Open a GitHub Issue
- Case study? Share your ecosystem map

---

**Last Updated:** May 2026 | **Maintainer:** Futurous Academy
