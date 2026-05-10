# Competitor Analysis Framework: 8-Dimension Analysis Prompt

**Copy and customize this prompt to analyze any digital banking feature.**

Replace `[PLACEHOLDER]` sections with your specific details.

---

## THE PROMPT (Copy Everything Below)

```
Analyze [COMPETITOR_BANK]'s "[FEATURE_NAME]" feature (launched [LAUNCH_DATE]) 
across the following dimensions for [YOUR_BANK]:

CORE CONTEXT:
- Feature Description: [Provide 2-3 sentences describing what the feature does]
- Known Adoption: [e.g., "2,700 customers in first 4 months; <60 second completion"]
- Target Segment: [e.g., "Migrants, international students"]
- Public Positioning: [How is the competitor marketing it?]

---

### 1. FEATURE MECHANICS & USER EXPERIENCE

Analyze these sub-dimensions:

- **Step-Through Workflow:** How does the feature work? What's the user journey? How does it compare to traditional competitor flows?
- **Friction Reduction:** What steps/time does it eliminate? Quantify time savings vs. traditional approach.
- **Technology Components:** What technologies are involved? (biometrics, AI, APIs, integrations, third-party vendors?)
- **Device/Platform Dependencies:** Mobile-only? Web support? Device requirements? (NFC, camera, etc.)
- **Session Management:** How does the system handle sessions? Can users pause and resume? Device trust states?
- **Fallback Pathways:** What happens if the feature fails? How do users complete the process alternatively?
- **Accessibility Considerations:** Who is excluded? (no NFC, older customers, non-smartphone users, international users?)

---

### 2. CUSTOMER EXPERIENCE IMPACT

Analyze these sub-dimensions:

- **Target Customer Segments:** Who benefits most? Who is explicitly or implicitly excluded?
- **Conversion Metrics Impact:** Estimated improvement in account opens, product adoption, completion rates (quantify if possible)
- **Drop-Off Points & Abandonment Risk:** Where do users typically fail? Abandonment rate impact?
- **Trust & Perception:** Does this feature build trust (e.g., "government-verified")? Erode it (too fast = risky)?
- **Speed vs. Traditional Flows:** Quantified time savings (if available: "60 seconds vs. 2-3 days")
- **Post-Feature Lifecycle Friction:** Does the advantage persist for product changes (credit card, loan), or just onboarding?
- **Repeat Verification:** For existing customers adding products, is the feature extended? Or do they fall back to traditional KYC?

---

### 3. REGULATORY & COMPLIANCE ANGLES

**Relevant Australian Frameworks:**

- **AML/CTF Act 2006 & AUSTRAC:** Does the feature satisfy Know Your Customer (KYC) / Customer Due Diligence (CDD) requirements? Any identity verification gaps?

- **APRA CPS 234 (Information Security):** How does the feature handle sensitive data? Biometric data? Third-party vendor risk management? Controls testing implications?

- **APRA CPS 230 (Operational Risk Management, effective July 2025):** Material service provider (MSP) due diligence. How does [COMPETITOR_BANK] manage vendor risk?

- **Privacy Act 1988 & Australian Privacy Principles:** Data collection, retention, and handling constraints. Especially for biometric/facial data. Do they store biometric data post-verification, or discard it?

- **ASIC Rules:** If applicable—product governance, disclosure, market integrity implications.

- **CDR (Consumer Data Right):** Future API portability. Is identity verification portable across institutions?

**Specific Compliance Questions:**

- **Regulatory Arbitrage Risk:** Did [COMPETITOR_BANK] launch before guidance existed? Will regulators tighten controls retrospectively?
- **Data Retention & Handling:** What data is collected? Stored? Retained? Beyond regulatory baseline?
- **Third-Party Vendor Risk:** Which vendors are involved? What's the CPS 234/230 control exposure?
- **Regulatory Notifications:** Did [COMPETITOR_BANK] notify AUSTRAC/APRA before/after launch? What approval/notification was required?
- **Government Database Integration:** Does the feature cross-check with government registers (e.g., passport office, deceased persons register)?

---

### 4. COMPETITIVE POSITIONING

Analyze these sub-dimensions:

- **Market First-Mover Advantage:** Is this truly novel in Australia/APAC? Who else is doing it?
- **Competitive Moat Strength:** How hard is this feature to copy? Timeline for competitors to match?
- **Customer Acquisition Funnel Impact:** Expected conversion lift? Account open velocity? Switching attraction?
- **Switching Cost Implications:** Does this feature reduce friction for customers switching TO [COMPETITOR_BANK]?
- **Digital-Native Brand Positioning:** Does this enhance [COMPETITOR_BANK]'s "innovation leader" narrative?
- **Implicit Regulatory Positioning:** Is [COMPETITOR_BANK] claiming innovation while operating in gray areas that regulators will later constrain?

---

### 5. TECHNICAL & OPERATIONAL RISKS

Analyze these sub-dimensions:

- **Data Security & Fraud Vectors:** What's exposed? What can be exploited? (biometric spoofing, deepfakes, document forgery?)
- **Third-Party Integrations:** Which vendors/providers are involved? Their security posture? CPS 234 control burden?
- **Real-Time Processing Latency:** UX implications of backend bottlenecks? Scalability at high volume?
- **System Resilience & Fallback:** What happens if primary system fails? Graceful degradation?
- **Data Privacy Constraints:** What's collected, processed, stored, retained? Beyond regulatory baseline?
- **Biometric/ML Risks:** Liveness detection accuracy? Face matching false positives? Demographic bias?

---

### 6. STRATEGIC IMPLICATIONS FOR [YOUR_BANK]

Provide 3-5 strategic response options. For each option include: timeline, cost estimate, go/no-go criteria, pros/cons.

**OPTION A (DEFENSIVE): Match or exceed the feature**
- Timeline & cost estimate (development, vendor licensing, compliance testing, regulatory approval)
- Regulatory approval pathway (AUSTRAC/APRA notification requirements)
- Pros vs. doing nothing
- Cons vs. doing nothing
- Go/no-go decision criteria (what customer research would justify this investment?)

**OPTION B (DIFFERENTIATE): Offer a superior alternative**
- What adjacent feature addresses the same customer pain point better?
- Why is it harder for the competitor to copy?
- Timeline & investment required
- Target segment focus (where does [YOUR_BANK] have advantage?)

**OPTION C (SEGMENT-SPECIFIC): Win underserved segments**
- Which customer segments does [COMPETITOR_BANK]'s feature exclude or underserve?
- How can [YOUR_BANK] serve those segments better?
- Quick wins vs. long-term platform plays

**OPTION D (LIFECYCLE/DEEPER VALUE): Reframe the competition**
- Does [COMPETITOR_BANK]'s feature only solve point-in-time friction (e.g., account opening)?
- How can [YOUR_BANK] own the entire customer lifecycle around this friction point?
- Example: Competitor solves onboarding speed; [YOUR_BANK] owns onboarding + product lifecycle + fraud detection

**OPTION E (MAINTAIN POSITION): Defend without matching**
- What is [YOUR_BANK]'s unique value prop that makes the competitor's feature less relevant?
- What messaging/positioning closes the competitive narrative gap?
- When is "doing nothing" the right strategic answer?

---

### 7. KEY METRICS TO MONITOR

Provide a dashboard of metrics to track quarterly/monthly:

**Customer Acquisition Metrics:**
- [COMPETITOR_BANK] new account growth rate (trend vs. baseline)
- [TARGET_SEGMENT] conversion rate for [COMPETITOR_BANK] vs. [YOUR_BANK]
- Time-to-activation for new accounts
- Account abandonment/drop-off rate by stage
- [YOUR_BANK]'s market share loss/gain in [TARGET_SEGMENT]

**Product Expansion Signals:**
- Does [COMPETITOR_BANK] extend the feature to new use cases? (credit card, loan, investment)
- Do other banks (NAB, Westpac, neobanks) launch similar features? Timeline?

**Fraud & Compliance Signals:**
- [COMPETITOR_BANK] fraud rate post-feature launch (if disclosed in regulatory filings)
- Synthetic identity fraud trends
- AUSTRAC/APRA enforcement actions or guidance updates related to this feature type

**Customer Sentiment:**
- Net Promoter Score (NPS) for [COMPETITOR_BANK] post-launch
- Social media / Reddit sentiment on the feature
- [YOUR_BANK] churn impact in [TARGET_SEGMENT]

---

### 8. 90-DAY ACTION PLAN

**Immediate (Days 1-30):**
- Stakeholder briefing & decision alignment (executive sponsors, risk, product leadership)
- Customer research: Survey [YOUR_BANK] customers on pain points addressed by this feature
- Regulatory scan: Submit RFI to AUSTRAC/APRA on expectations for similar features
- Competitive tracking: Set up monitoring dashboard (public announcements, fraud metrics, regulatory filings)

**Short-Term (Days 30-60):**
- Feature feasibility study:
  * Option A (match feature): Vendor evaluation, cost estimate, timeline
  * Option B (differentiate): Design alternative approach, cost, timeline
  * Option E (position differently): Marketing strategy, messaging framework
- Internal alignment: Prioritize against existing roadmap; get product/engineering/risk buy-in
- Pilot planning (if pursuing feature): Define success metrics, cohort size, rollback criteria

**Medium-Term (Days 60-90):**
- Go/no-go decision: Which strategic option is executable given constraints?
- Execution begins (if chosen): Development, vendor onboarding, compliance review
- Metrics baseline: Establish pre-feature KPIs to measure competitive impact

---

[OPTIONAL: ADD CUSTOM DIMENSIONS]

---

**SUBMISSION NOTES:**

Please provide:
- Confidence levels for claims (public data vs. inference)
- Flag regulatory uncertainties
- Quantify competitive impact where possible
- Focus on [YOUR_BANK]'s strategic options (not just describing competitor)

I'll use this analysis for:
- [Stakeholder decision / Executive briefing / Roadmap planning / Regulatory engagement]
```

---

## How to Use This Prompt

### Step 1: Copy Everything Above
(From "Analyze [COMPETITOR_BANK]..." through the final section)

### Step 2: Fill in the Placeholders

```
[COMPETITOR_BANK] → e.g., "Commonwealth Bank"
[FEATURE_NAME] → e.g., "Passport NFC Onboarding"
[LAUNCH_DATE] → e.g., "January 2026"
[YOUR_BANK] → e.g., "ANZ"
[TARGET_SEGMENT] → e.g., "Migrants, international students"
```

### Step 3: Add Context

In the CORE CONTEXT section, fill in:
- Feature Description (what it actually does)
- Known Adoption (public metrics if available)
- Target Segment (who it serves)
- Public Positioning (competitor's messaging)

### Step 4: Add Custom Dimensions (Optional)

If you have specific concerns, add a section before the final note:

```
CUSTOM ANALYSIS DIMENSIONS:

PRIMARY FOCUS: [What matters most to your org?]
SECONDARY FOCUS: [What's secondary?]

REGULATORY DEEP-DIVE:
- Specific CPS 234/230 questions
- AUSTRAC concerns
- Privacy implications

ORGANIZATIONAL CONSTRAINTS:
- Budget limit
- Timeline constraint
- Capability limitations

DECISION URGENCY:
- When does leadership need an answer?
- What's driving the urgency?

DELIVERABLE PREFERENCE:
- Format (executive summary vs. comprehensive)
- Audience (board vs. product team vs. compliance)
- Tone (candid vs. diplomatic)
```

### Step 5: Paste into Claude & Submit

Go to [claude.ai](https://claude.ai), create new conversation, paste the entire prompt.

Submit and wait for analysis (~3-5 minutes).

---

## Example: Completed Prompt (CBA Passport NFC)

```
Analyze Commonwealth Bank's "Passport NFC Onboarding" feature (launched January 2026) 
across the following dimensions for ANZ:

CORE CONTEXT:
- Feature Description: Customers can open bank accounts in under 60 seconds by holding an NFC-enabled ePassport to their phone. System reads encrypted passport chip data, performs biometric face match, and provisions account. Uses no manual document review.
- Known Adoption: 2,700 customers onboarded in first 4 months
- Target Segment: Migrants, international students, high-mobility professionals
- Public Positioning: "First Australian bank to offer airport-grade security"; "Remove friction for newcomers to Australia"

### 1. FEATURE MECHANICS & USER EXPERIENCE

Step-through workflow: 
- Customer selects "Open Account"
- Holds NFC passport to phone back
- App reads encrypted chip → auto-populates KYC form
- Customer takes selfie → biometric liveness detection
- System confirms identity match → account provisioned
- Total time: <60 seconds

[Continue with other dimensions...]
```

Full example: See `case-studies/cba-passport-nfc.md`

---

## Pro Tips

### 1. **Be Specific About Data Sources**
- ✅ "CBA announced 2,700 customers; public press release"
- ❌ "Probably has a lot of customers"

### 2. **Flag Unknowns Explicitly**
- ✅ "Technology vendor not publicly disclosed; likely ReadID or Innovatrics"
- ❌ "Vendor is unknown" (leave it at that)

### 3. **Provide Regulatory Context**
- ✅ "This affects AUSTRAC KYC requirements and APRA CPS 234 controls testing"
- ❌ "This is a compliance issue"

### 4. **Customize for Your Audience**
If your audience is Risk/Compliance, emphasize controls. If it's Product, emphasize customer impact. Tell Claude:
- "Audience: Risk & Compliance team; emphasize controls gaps"
- "Audience: Executive; focus on strategic options and go/no-go criteria"

### 5. **Request Output Format**
At the end, specify what you need:
- "Provide a 2-page executive summary + 5-slide deck outline"
- "Provide detailed analysis + strategic options (I'll present to board)"
- "Provide analysis with confidence levels (high confidence public data, flag inferences)"

---

## Next Steps

1. **Copy this prompt**
2. **Fill in your feature details**
3. **Paste into Claude**
4. **Get your analysis**
5. **Add case study to repo** (optional but encouraged)

---

**Questions?** Open an issue or email. This framework is meant to evolve based on usage.

Happy analyzing! 🚀
