# Futurous Artifacts Versioning & Roadmap

**Semantic Versioning: MAJOR.MINOR.PATCH**

---

## Current Release Status

### ✅ Stable (Production Ready)

#### Prospective Analysis v2.1
- **Released:** 2026-05-20
- **Status:** Stable
- **Code Size:** 12.4 KB
- **Components:** 8 sections
- **Breaking Changes:** None

**Changelog v2.1:**
```
- Added "Leviers de Transition" section (actionable recommendations)
- Improved data visualization with Minto pyramid callouts
- Enhanced scenario probability display
- Better mobile responsiveness
- Refined color hierarchy (laser accent on critical insights)
```

**Previous:**
- v2.0 (2026-05-10): Complete restructure with Minto pyramid
- v1.5 (2026-04-15): Initial release (basic structure)

---

#### Complexity Dashboard v1.2
- **Released:** 2026-05-20
- **Status:** Stable
- **Code Size:** 18.7 KB
- **Components:** 6 interactive sections
- **Breaking Changes:** None

**Changelog v1.2:**
```
- Interactive actor nodes (click to expand details)
- Tension intensity color coding (high vs medium)
- Improved Power-Interest matrix clarity
- Zoom controls for network visualization
- Added engagement strategy recommendations per quadrant
```

**Previous:**
- v1.0 (2026-04-20): Initial release with 11 actors + 5 tensions

---

### 🟡 Beta (Field Testing)

#### Tech-Socio-Ethical Framework v1.0-beta
- **Target Release:** Q3 2026
- **Current Status:** Beta testing
- **Code Size (est.):** 14.2 KB
- **Components (est.):** 5 sections

**Features (Planned):**
- Three pillar analysis: Technology | Sociology | Ethics/Regulation
- Cross-pillar impact matrix
- Risk assessment quadrants
- Governance pathway recommendations
- IOC compatibility layer

**Feedback Needed:**
- Field testing with 3-5 real disruption cases
- Validation of impact severity scales
- Refinement of governance pathways

---

### 🔄 Roadmap (Planned)

#### Q2 2026: Legacy Impact Framework
- **Target Release:** June 2026
- **Scope:** Logic | Legacy | Liability framework for mega-events
- **Features:**
  - Timeline prospective (T-5 to T+10 years around event)
  - Stakeholder outcome mapping
  - Integrated metrics dashboard
  - IOC Transfer of Knowledge alignment
  
**Priority:** Belgrade 2027 Expo integration

---

#### Q3 2026: Tech-Socio-Ethical Release
- Finalize beta testing results
- Polish documentation
- Create field case studies
- Release v1.0 stable

---

#### Q4 2026: Academy Integration
- Bundle templates into Futurous Academy curriculum
- Create training modules for each template
- Develop instructor guides
- Launch certification program

---

#### 2027: Open-Source Initiative
- Migrate to public GitHub (this repo)
- Create npm package
- Establish community contribution framework
- Multi-language documentation (FR/EN/ES/DE)

---

## Version History (Complete)

| Template | Version | Date | Status | Notes |
|----------|---------|------|--------|-------|
| **Prospective** | 2.1 | 2026-05-20 | ✅ Stable | Transition levers added |
| **Prospective** | 2.0 | 2026-05-10 | ✅ Stable | Minto pyramid restructure |
| **Prospective** | 1.5 | 2026-04-15 | 📦 Archived | Initial release |
| **Complexity** | 1.2 | 2026-05-20 | ✅ Stable | Interactive improvements |
| **Complexity** | 1.0 | 2026-04-20 | ✅ Stable | Initial release |
| **TSE Framework** | 1.0-beta | TBD | 🟡 Beta | Field testing underway |
| **Legacy Framework** | 1.0 | Q2 2026 | 🔄 Roadmap | In development |

---

## Release Process

### When Templates Update

1. **Code Change** → Increment version number in source
2. **Changelog** → Update relevant CHANGELOG.md
3. **Hub Update** → Update HUB status in FUTUROUS_ARTIFACTS_HUB.jsx
4. **Git Commit** → `feat(templates): Release [Name] vX.Y.Z`
5. **Tag Release** → `git tag vX.Y.Z`
6. **Documentation** → Update this file + README

### Versioning Rules

- **MAJOR (X.0.0):** Breaking changes, structural redesign
- **MINOR (0.Y.0):** New features, non-breaking improvements
- **PATCH (0.0.Z):** Bug fixes, documentation updates

**Example:**
- v1.0 → v1.1: Added new section (MINOR)
- v1.1 → v2.0: Restructured core logic (MAJOR)
- v1.1 → v1.1.1: Fixed typo in text (PATCH)

---

## Backward Compatibility

**Policy:** All versions maintain API compatibility within same MAJOR version.

- ✅ v2.0 → v2.1: Safe upgrade (no breaking changes)
- ⚠️ v1.x → v2.0: May require data structure updates
- 🔴 Never use: Versions marked "Archived"

---

## Long-Term Roadmap (2027+)

### Year 2: Expansion
- [ ] Templates for specific sectors (sports, infrastructure, digital)
- [ ] Multi-language support (FR/EN/ES)
- [ ] Integration with data sources (APIs, real-time feeds)
- [ ] Mobile-native versions

### Year 3: Ecosystem
- [ ] Community-contributed templates
- [ ] Professional certification program
- [ ] Commercial licensing for enterprises
- [ ] Academic partnerships (universities, think tanks)

---

## How to Report Issues

Found a bug or inconsistency?

1. **Check:** Is it in a stable or beta template?
2. **Report:** Open GitHub Issue with:
   - Template name & version
   - What you expected vs. what happened
   - Screenshots/code samples
3. **Track:** Issues tagged by template and severity

---

## Questions About Versions?

- **Which version should I use?** → Always the latest stable (✅)
- **Can I use beta templates?** → Yes, but expect changes
- **When will X be released?** → Check Roadmap above
- **Is my data compatible?** → Check Breaking Changes in release notes

---

**Last Updated:** May 20, 2026  
**Maintained By:** Futurous Academy  
**Next Review:** Q3 2026
