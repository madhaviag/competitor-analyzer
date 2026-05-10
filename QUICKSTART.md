# Quick Start: Analyze a Competitor Feature in 5-10 Minutes

## Three Ways to Use This Framework

### **Way 1: Copy-Paste (5 minutes) ⭐ Fastest**

**Step 1:** Open `FRAMEWORK.md`

**Step 2:** Copy the entire framework prompt

**Step 3:** Go to [claude.ai](https://claude.ai)

**Step 4:** Create a new conversation and paste the framework

**Step 5:** Fill in the placeholders:
```
Analyze [COMPETITOR_BANK]'s [FEATURE_NAME] feature (launched [LAUNCH_DATE])...
```

Replace with your details:
```
Analyze Commonwealth Bank's Passport NFC Onboarding feature (launched January 2026)
across the following dimensions for ANZ...
```

**Step 6:** Submit to Claude

**Step 7:** Get your analysis (3,000-4,000 words with strategic options)

---

### **Way 2: Interactive Form (10 minutes) ⭐ Most Polished**

**Step 1:** Open `tools/analyzer.jsx` in Claude Code

**Step 2:** Fill in the web form:
- Feature Name
- Competitor Bank
- Your Bank
- Launch Date
- Key Metrics
- Target Segment
- Public Positioning
- Custom Dimensions (optional)

**Step 3:** Click "Copy Prompt to Clipboard"

**Step 4:** Go to [claude.ai](https://claude.ai)

**Step 5:** Create a new conversation and paste the generated prompt

**Step 6:** Submit to Claude

**Step 7:** Get your analysis

---

### **Way 3: Study the Example (30 minutes) ⭐ Most Thorough**

**Step 1:** Read `case-studies/cba-passport-nfc.md`

This is a **full 10,000+ word analysis** of Commonwealth Bank's passport NFC feature. It shows you:
- How to structure the analysis
- What depth of thinking is expected
- How to extract strategic insights
- How to present findings to stakeholders

**Step 2:** Notice the 8 dimensions in action:
1. Feature Mechanics & UX
2. Customer Experience
3. Regulatory & Compliance
4. Competitive Positioning
5. Technical & Operational Risks
6. Strategic Response Options
7. Key Metrics to Monitor
8. 90-Day Action Plan

**Step 3:** Adapt to your feature

**Step 4:** Submit for analysis

---

## Which Method Should I Use?

| If You... | Use Method |
|-----------|-----------|
| Need analysis in 5 minutes | **Method 1** (copy-paste) |
| Want a polished UX | **Method 2** (interactive form) |
| Want to understand depth | **Method 3** (study example) |
| Learning for the first time | **Method 3**, then **Method 1** |
| Using regularly | **Method 2** (fastest once set up) |

---

## Example: Analyzing CBA's Passport Feature

### Your Inputs:
```
Feature Name: Passport NFC Onboarding
Competitor Bank: Commonwealth Bank
Your Bank: ANZ
Launch Date: January 2026
Key Metrics: 2,700 customers in first 4 months, <60 second onboarding
Target Segment: Migrants, international students
Public Positioning: "First Australian bank to offer airport-grade security for account opening"
```

### What You Get Back:
A comprehensive analysis including:

✅ **Feature Mechanics** — How NFC + biometric + liveness detection works  
✅ **Customer Impact** — Estimated 5-15% conversion lift for migration segment  
✅ **Regulatory Deep-Dive** — APRA CPS 234 controls, AUSTRAC compliance, July 2026 implications  
✅ **Competitive Threat** — First-mover advantage vs. long-term moat  
✅ **Risk Assessment** — Fraud vectors, vendor risk, scalability  
✅ **Strategic Options** — 5 specific response alternatives (defend, differentiate, segment, lifecycle, maintain)  
✅ **Metrics Dashboard** — What to monitor quarterly  
✅ **90-Day Plan** — Stakeholder briefing → feasibility → decision  

**Full example:** See `case-studies/cba-passport-nfc.md`

---

## Tips for Best Results

### 1. **Be Specific About Your Data**
❌ "Launched recently, some customers using it"  
✅ "Launched January 2026, 2,700 customers in 4 months, <60 second completion"

### 2. **Include Regulatory Context**
❌ Just describe the feature  
✅ Include: "This affects AUSTRAC KYC requirements" or "APRA CPS 234 controls implications"

### 3. **Flag What You Don't Know**
❌ Guess at metrics  
✅ "Technology vendor not disclosed" or "No public fraud metrics released"

This helps Claude calibrate confidence levels in the analysis.

### 4. **Add Custom Dimensions**
If you have specific concerns:
- Regulatory focus ("What are the ASIC implications?")
- Timeline pressure ("Executive decision needed in 3 weeks")
- Organizational constraints ("Max $2M budget")
- Audience ("Compliance team, not board")

Include these in the prompt → Claude tailors analysis to your context.

### 5. **Request Specific Output Format**
At the end of your prompt, add:

> "Provide high confidence for public data, flag inferences. Focus especially on:
> - Regulatory compliance gaps
> - Strategic response options (which is most viable?)
> - 90-day action plan (go/no-go decision point)"

---

## Expected Analysis Time

| Step | Time |
|------|------|
| Copying prompt or filling form | 5-10 min |
| Claude analyzing (streaming) | 3-5 min |
| Reading analysis | 10-20 min |
| Discussing with stakeholders | 30 min - 2 hours |
| **Total to decision** | **1-3 hours** |

(Much faster than starting from scratch)

---

## What to Do With Your Analysis

### For Stakeholders:
1. **Executive summary** — Share 2-page overview + strategic options
2. **Decision point** — Use 90-day plan to structure go/no-go decision
3. **Detailed backup** — Provide full analysis for Q&A

### For Your Own Thinking:
1. **Refine positioning** — Which strategic option fits ANZ best?
2. **Start roadmap** — What's the 3-6 month execution plan?
3. **Monitor metrics** — Set up tracking dashboard per framework

### For Content:
1. **LinkedIn post** — "Here's how I analyzed [feature]; key insight is..."
2. **Case study** — Write up your findings + decisions for others
3. **Internal playbook** — Document your competitive response

---

## Troubleshooting

### Q: Claude says "I need more context"
**A:** You're missing key data. Add:
- Specific metrics (not just "very successful")
- Regulatory framework relevant to your industry
- Your organization's constraints (budget, timeline, capability)

### Q: Analysis is too generic
**A:** Add custom dimensions. Tell Claude specifically what matters to you:
- "Focus on APRA CPS 234 controls testing implications"
- "Timeline: Executive decision needed in 3 weeks"
- "Audience: Risk & Compliance team, not board"

### Q: I don't understand a section
**A:** Ask Claude for clarification. Good follow-up prompts:
- "Explain Strategic Option B in more detail. What would implementation look like?"
- "What's the regulatory risk here? Will AUSTRAC push back?"
- "How long would Option A take to execute?"

### Q: I want to add my analysis as a case study
**A:** Copy `case-studies/TEMPLATE.md` and fill it in. Submit a pull request to this repo.

---

## Next Steps

### Right Now (10 minutes):
```
1. Pick a competitor feature you care about
2. Use Method 1 (copy-paste) or Method 2 (form)
3. Get your analysis
4. Skim the results
```

### This Week:
```
1. Read the full analysis
2. Share with 1-2 stakeholders
3. Discuss strategic options
4. Make a go/no-go decision
```

### Next Month:
```
1. Write a case study of your analysis
2. Share learnings on LinkedIn
3. Build competitive tracking with this framework
```

---

## Questions?

### How do I customize this for my company?
Adapt the regulatory framework (section 3) to your industry. The 8 dimensions work for any digital product.

### Can I use this for non-banking features?
Yes. Replace the regulatory context with your industry's requirements (healthcare = HIPAA, fintech = FINRA, etc.).

### How often should I run this analysis?
Whenever a competitor launches a material feature. Weekly for fast-moving neobanks, monthly for traditional banks.

### Is this better than hiring analysts?
It's a multiplier. Analysts working WITH this framework are 2-3x faster + more thorough than analysts without structure.

---

## You're Ready

Pick your method, grab a feature, and go analyze. 

Come back with what you learn. 🚀

---

**Last Updated:** May 2026
