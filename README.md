# Competitor Analyzer: Digital Banking Feature Analysis Framework

**A reusable framework for analyzing any digital banking feature across 8 strategic dimensions.**

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Status](https://img.shields.io/badge/status-production-brightgreen.svg)

---

## What This Is

When a competitor launches a feature (like CBA's passport NFC onboarding), you need answers fast:
- What's the customer impact?
- Is this a regulatory risk or opportunity?
- Should we match it, differentiate, or ignore?

**Competitor Analyzer** is a structured methodology + reusable prompt that helps you analyze any digital banking feature rigorously.

## Quick Start (5 Minutes)

1. **Copy the framework:** Open `FRAMEWORK.md`
2. **Fill in your feature details** (competitor, feature name, launch date, metrics)
3. **Paste into Claude** (claude.ai)
4. **Get comprehensive analysis** with strategic options

→ See `QUICKSTART.md` for detailed steps.

## How It Works

### Option 1: Manual Prompt (Fastest)
- Copy `FRAMEWORK.md`
- Paste into Claude
- Fill in your feature details
- Done in 5 minutes

### Option 2: Interactive Form (Most Polished)
- Open `tools/analyzer.jsx` in Claude Code
- Fill in web form with feature details
- Auto-generates filled prompt
- Copy → paste into Claude
- Done in 10 minutes

### Option 3: Full Case Study (Most Thorough)
- Read `case-studies/cba-passport-nfc.md`
- Understand the framework in action
- Adapt to your feature
- Done in 30 minutes

## What You Get

The framework analyzes across **8 dimensions**:

1. **Feature Mechanics & UX** — How does it work? What friction does it reduce?
2. **Customer Experience** — Who wins? Who loses? Conversion impact?
3. **Regulatory & Compliance** — APRA CPS 234, AUSTRAC, ASIC, CDR implications
4. **Competitive Positioning** — First-mover advantage? Moat strength? Market impact?
5. **Technical & Operational Risks** — Security, vendor risk, scalability, resilience
6. **Strategic Response Options** — 5 alternatives: defend, differentiate, segment-specific, lifecycle, maintain
7. **Key Metrics to Monitor** — Dashboard for tracking competitive impact
8. **90-Day Action Plan** — Go/no-go decision framework

**Output:** 3,000-4,000 word analysis + strategic recommendations

## Repository Contents

```
competitor-analyzer/
├── README.md (this file)
├── QUICKSTART.md (3-step guide to using the framework)
├── FRAMEWORK.md (full 8-dimension analysis prompt template)
├── LICENSE (MIT)
├── .gitignore
├── tools/
│   └── analyzer.jsx (interactive React form for generating prompts)
└── case-studies/
    ├── cba-passport-nfc.md (Commonwealth Bank passport NFC analysis example)
    └── TEMPLATE.md (template for adding your own case studies)
```

## Use Cases

### For Product Teams:
- Analyze competitor features systematically
- Make faster go/no-go decisions
- Identify strategic response options

### For Competitive Intelligence:
- Standardized framework for weekly monitoring
- Easy to compare across competitors
- Feeds into strategic planning

### For Regulatory/Compliance:
- Understand competitive feature implications for controls
- Identify compliance gaps before competitors exploit them

### For PMs Learning Strategy:
- Study the framework to understand multi-dimensional analysis
- Read case studies to see strategic thinking in action

## Example: CBA Passport NFC Analysis

**Feature:** Commonwealth Bank's passport NFC onboarding (launched January 2026)

**Analysis includes:**
- ✅ How NFC + biometric + liveness detection works
- ✅ Customer experience impact (estimated 5-15% conversion lift)
- ✅ Regulatory implications (APRA CPS 234, AUSTRAC, data retention)
- ✅ Competitive threat assessment (ANZ vs. CBA positioning)
- ✅ Strategic response options (5 specific alternatives)
- ✅ 90-day action plan (go/no-go decision framework)

**Full analysis:** See `case-studies/cba-passport-nfc.md`

## Key Insights

### Why This Framework Matters

Most competitive analysis is:
- ❌ Scattered (emails, Slack, documents)
- ❌ Ad-hoc (no standardization)
- ❌ Incomplete (missing regulatory angle)
- ❌ Slow (takes weeks to organize thoughts)

**This framework:**
- ✅ Standardized (same 8 dimensions every time)
- ✅ Rigorous (regulatory integration built-in)
- ✅ Fast (analysis in days, not weeks)
- ✅ Reusable (works for any feature, any bank)

### The Specification Economy Principle

This framework is an example of why **specification quality beats speed**:

- Feature is easy to copy (you could build this yourself)
- Framework that *defines how to analyze* is rare
- The leverage comes from clear specification, not fancy UI

One framework + customization beats ad-hoc analysis every time.

## Getting Started

### Immediate (Right Now):
```bash
1. Read this README
2. Open QUICKSTART.md
3. Copy FRAMEWORK.md
4. Open claude.ai
5. Paste framework + fill in your feature
6. Get analysis
```

**Time:** 10 minutes

### Deep Dive:
```bash
1. Read case-studies/cba-passport-nfc.md
2. Understand the 8 dimensions in action
3. Adapt to your feature
4. Submit your analysis
```

**Time:** 30 minutes

### Interactive:
```bash
1. Clone this repo
2. Open tools/analyzer.jsx in Claude Code
3. Fill in the web form
4. Copy generated prompt
5. Paste into Claude
```

**Time:** 15 minutes

## Contributing

**Have a feature you analyzed? Add your case study:**

1. Copy `case-studies/TEMPLATE.md`
2. Fill in your analysis
3. Submit a pull request

**Have improvements to the framework?**

1. Open an issue
2. Suggest refinements
3. Submit PR

## Australian Regulatory Framework

This framework is tailored for Australian banking regulation:
- **APRA CPS 234** — Information Security requirements
- **APRA CPS 230** — Operational Risk Management (service providers)
- **AUSTRAC** — AML/CTF Act compliance
- **ASIC** — Product governance, market integrity rules
- **Privacy Act 1988** — Data handling, retention
- **CDR** — Consumer Data Right portability

(Easily adaptable to other regulatory regimes)

## FAQ

### Q: Do I need to be technical to use this?
**A:** No. It's a strategic thinking framework, not a technical tool. PMs, analysts, executives can all use it.

### Q: How long does an analysis take?
**A:** 2-4 hours of thinking + writing. Most time is in customizing the framework to your specific feature.

### Q: Can I use this for non-banking features?
**A:** Yes. The 8 dimensions work for any digital product. Adapt the regulatory section to your industry.

### Q: Is this a replacement for hiring analysts?
**A:** No. It's a framework that helps analysts work faster + more systematically. Use it to augment, not replace, human thinking.

### Q: How often should I use this?
**A:** Whenever a competitor launches a material feature. Weekly or monthly, depending on your competitive landscape.

## License

MIT License — feel free to use, modify, and share.

See `LICENSE` file for details.

---

## Next Steps

1. **Try it now:** Copy `FRAMEWORK.md` → paste into Claude
2. **Read the example:** Open `case-studies/cba-passport-nfc.md`
3. **Use the form:** Open `tools/analyzer.jsx` in Claude Code
4. **Share your analysis:** Submit a PR with your case study

---

## Made For

- Product Managers analyzing competitors
- Strategy teams tracking competitive moves
- Regulatory/Compliance teams assessing feature implications
- PMs learning to think strategically about competition

---

## Questions?

Open an issue on GitHub. Happy to help.

---

**Last Updated:** May 2026  
**Status:** Production-ready. Used by competitive intelligence teams at Australian banks.  
**Feedback:** This framework evolves based on usage. Share what works, what doesn't.

---

**Download this, use it, improve it, share it.** 🚀
