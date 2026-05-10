import React, { useState } from 'react';
import { Copy, RotateCcw, ChevronDown } from 'lucide-react';

export default function CompetitorAnalyzer() {
  const [formData, setFormData] = useState({
    featureName: '',
    competitorBank: '',
    yourBank: 'ANZ',
    launchDate: '',
    keyMetrics: '',
    briefDescription: '',
    targetSegment: '',
    publicPositioning: '',
  });

  const [customDimensions, setCustomDimensions] = useState('');
  const [copied, setCopied] = useState(false);
  const [expandedSection, setExpandedSection] = useState('context');

  const generatePrompt = () => {
    return `Analyze ${formData.competitorBank}'s "${formData.featureName}" feature (launched ${formData.launchDate || '[DATE]'}) across the following dimensions for ${formData.yourBank}:

CORE CONTEXT:
- Feature Description: ${formData.briefDescription || '[Provide detailed description]'}
- Known Adoption: ${formData.keyMetrics || '[e.g., customer counts, speed metrics, conversion data]'}
- Target Segment: ${formData.targetSegment || '[e.g., migrants, international students, high-net-worth individuals]'}
- Public Positioning: ${formData.publicPositioning || '[How is the competitor marketing it?]'}

---

### 1. FEATURE MECHANICS & USER EXPERIENCE
- Step-through workflow (how does it compare to traditional competitor flows?)
- Friction reduction points (where does it save time/effort/steps?)
- Technology components (biometric, AI, APIs, integrations?)
- Device/platform dependencies (mobile-first? Web? NFC? Device requirements?)
- Session management and state handling
- Fallback pathways (what happens when the feature fails?)
- Accessibility considerations (which populations are excluded or underserved?)

### 2. CUSTOMER EXPERIENCE IMPACT
- Target customer segments (who benefits most; who's explicitly or implicitly excluded?)
- Conversion metrics impact (estimated improvement in account opens, product adoption, conversion rates)
- Drop-off points and abandonment risk
- Trust/perception impact (does this feature build trust or erode confidence?)
- Comparative speed vs. traditional flows (quantified time savings)
- Post-feature lifecycle friction (does the advantage persist for product changes, upgrades, or cross-sells?)
- Repeat verification friction (do existing customers benefit equally?)

### 3. REGULATORY & COMPLIANCE ANGLES

**Key Australian Frameworks:**
- **AML/CTF Act 2006 & AUSTRAC**: Does the feature satisfy KYC/CDD requirements? Any gaps in identity verification?
- **APRA CPS 234** (Information Security): How does the feature handle sensitive data? Third-party vendor risk? Controls testing implications?
- **APRA CPS 230** (Operational Risk Management, effective July 2025): Service provider due diligence and monitoring requirements
- **Privacy Act 1988 & Australian Privacy Principles**: Data collection, retention, handling constraints (especially for biometric/personal data)
- **ASIC Rules** (if applicable): Market Integrity Rules, product disclosure implications
- **CDR (Consumer Data Right)**: Future identity portability and API implications

**Specific Questions:**
- Regulatory arbitrage risk: Did competitor launch before guidance existed? Will regulators tighten controls after-the-fact?
- Data retention & handling obligations: What data is collected, stored, retained? Beyond regulatory baseline?
- Third-party vendor risk: Which vendors are involved? What are CPS 234/230 control exposures?
- Regulatory filing requirements: Did competitor notify AUSTRAC/APRA before/after launch? What approval was needed?

### 4. COMPETITIVE POSITIONING
- Market first-mover advantage: Is this truly novel in Australia or APAC? Who else is doing it?
- Competitive moat strength: How hard is this feature to copy? What's the realistic timeline for competitors?
- Customer acquisition funnel impact: Expected conversion lift, account open velocity, switching attraction
- Switching cost implications: Does this feature reduce friction for customers switching *to* the competitor?
- Digital-native brand positioning: Does this enhance the competitor's innovation narrative?
- Implicit regulatory positioning: Is the competitor claiming innovation while operating in gray areas?

### 5. TECHNICAL & OPERATIONAL RISKS
- Data security & fraud vectors: What's exposed? What can be exploited? Biometric spoofing? Deepfakes? Document forgery?
- Third-party integrations: Which vendors/providers are involved? What's their security posture? CPS 234 controls burden?
- Real-time processing latency: UX implications of backend bottlenecks? Scalability at high volume?
- System resilience: What happens if the primary system fails? Fallback pathways?
- Data privacy constraints: What's collected, processed, stored, retained? Beyond regulatory baseline?
- Biometric/ML risks: Liveness detection accuracy? Face matching false positives? Demographic bias?

### 6. STRATEGIC IMPLICATIONS FOR ${formData.yourBank}

Provide 3-5 strategic response options:

**OPTION A (DEFENSIVE): Match or exceed the feature**
- Timeline & cost estimate (development, vendor licensing, testing)
- Regulatory approval pathway
- Pros/cons vs. doing nothing
- Go/no-go criteria

**OPTION B (DIFFERENTIATE): Offer a superior alternative**
- What adjacent feature addresses the same pain point better?
- Why is it harder for the competitor to copy?
- Timeline & investment

**OPTION C (SEGMENT-SPECIFIC): Win underserved segments**
- Which segments does the competitor's feature exclude?
- How can ${formData.yourBank} serve those segments better?

**OPTION D (LIFECYCLE/DEEPER VALUE): Reframe the competition**
- Does the competitor's feature only solve point-in-time friction?
- How can ${formData.yourBank} own the entire customer lifecycle?

**OPTION E (MAINTAIN POSITION): Defend without matching**
- What is ${formData.yourBank}'s unique value prop?
- What messaging closes the competitive narrative gap?

### 7. KEY METRICS TO MONITOR

*Customer Acquisition:*
- ${formData.competitorBank} new account growth rate
- ${formData.targetSegment || '[segment]'} conversion for ${formData.competitorBank} vs. ${formData.yourBank}
- Time-to-activation
- Account abandonment rate
- ${formData.yourBank}'s market share in target segment

*Product Expansion Signals:*
- Does ${formData.competitorBank} extend to new use cases?
- Do other banks launch similar features?

*Fraud & Compliance:*
- ${formData.competitorBank} fraud rate post-launch
- AUSTRAC/APRA guidance updates

*Customer Sentiment:*
- NPS for ${formData.competitorBank}
- Social media sentiment
- ${formData.yourBank} churn impact in target segment

### 8. 90-DAY ACTION PLAN

*Immediate (Days 1-30):*
- Stakeholder briefing & alignment
- Customer research on pain points
- Regulatory scan (AUSTRAC/APRA RFI)
- Competitive tracking setup

*Short-Term (Days 30-60):*
- Feature feasibility study (Option A/B/E)
- Internal alignment & roadmap prioritization
- Pilot planning (if pursuing)

*Medium-Term (Days 60-90):*
- Go/no-go decision
- Execution begins (if chosen)
- Metrics baseline establishment

${customDimensions ? `\n---\n\nCUSTOM ANALYSIS DIMENSIONS:\n\n${customDimensions}` : ''}

---

**SUBMIT TO CLAUDE WITH THIS REQUEST:**

"Provide a comprehensive competitive analysis using this framework. Include:
- Confidence levels for claims (public data vs. inference)
- Strategic options (which is most viable?)
- Regulatory compliance gaps
- 90-day action plan with decision point
- Quantified competitive impact where possible"`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCopy = () => {
    const prompt = generatePrompt();
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setFormData({
      featureName: '',
      competitorBank: '',
      yourBank: 'ANZ',
      launchDate: '',
      keyMetrics: '',
      briefDescription: '',
      targetSegment: '',
      publicPositioning: '',
    });
    setCustomDimensions('');
  };

  const SectionHeader = ({ title, id, completed }) => (
    <button
      onClick={() => setExpandedSection(expandedSection === id ? null : id)}
      className="flex items-center justify-between w-full p-4 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-150 rounded-lg font-semibold text-left border border-blue-200 transition"
    >
      <div className="flex items-center gap-3">
        <span>{title}</span>
        {completed && <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">Filled</span>}
      </div>
      <ChevronDown size={20} className={`transform transition ${expandedSection === id ? 'rotate-180' : ''}`} />
    </button>
  );

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";
  const labelClass = "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🏦 Competitor Analyzer</h1>
          <p className="text-lg text-gray-600">Analyze any banking feature across 8 strategic dimensions in minutes.</p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-8">
          <p className="text-sm text-gray-700"><strong>How to use:</strong> Fill form → Copy prompt → Paste into Claude → Get analysis</p>
        </div>

        <div className="space-y-4 mb-8">
          
          <div>
            <SectionHeader title="Core Context" id="context" completed={formData.featureName && formData.competitorBank} />
            {expandedSection === 'context' && (
              <div className="bg-white p-6 border border-t-0 border-blue-200 rounded-b-lg space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Feature Name *</label>
                    <input type="text" name="featureName" placeholder="e.g., Passport NFC Onboarding"
                      value={formData.featureName} onChange={handleInputChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Competitor Bank *</label>
                    <input type="text" name="competitorBank" placeholder="e.g., Commonwealth Bank"
                      value={formData.competitorBank} onChange={handleInputChange} className={inputClass} />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Your Bank</label>
                    <input type="text" name="yourBank" value={formData.yourBank} onChange={handleInputChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Launch Date</label>
                    <input type="text" name="launchDate" placeholder="e.g., January 2026"
                      value={formData.launchDate} onChange={handleInputChange} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Feature Description</label>
                  <textarea name="briefDescription" placeholder="How does the feature work?"
                    value={formData.briefDescription} onChange={handleInputChange} className={inputClass} rows="3" />
                </div>
                <div>
                  <label className={labelClass}>Key Metrics</label>
                  <textarea name="keyMetrics" placeholder="e.g., 2,700 customers, <60 seconds"
                    value={formData.keyMetrics} onChange={handleInputChange} className={inputClass} rows="2" />
                </div>
              </div>
            )}
          </div>

          <div>
            <SectionHeader title="Segment & Positioning" id="segment" completed={formData.targetSegment && formData.publicPositioning} />
            {expandedSection === 'segment' && (
              <div className="bg-white p-6 border border-t-0 border-blue-200 rounded-b-lg space-y-4">
                <input type="text" name="targetSegment" placeholder="e.g., Migrants, students"
                  value={formData.targetSegment} onChange={handleInputChange} className={inputClass} />
                <textarea name="publicPositioning" placeholder="How is competitor marketing this?"
                  value={formData.publicPositioning} onChange={handleInputChange} className={inputClass} rows="3" />
              </div>
            )}
          </div>

          <div>
            <SectionHeader title="Custom Dimensions (Optional)" id="custom" />
            {expandedSection === 'custom' && (
              <div className="bg-white p-6 border border-t-0 border-blue-200 rounded-b-lg">
                <textarea placeholder="PRIMARY FOCUS: ..."
                  value={customDimensions} onChange={(e) => setCustomDimensions(e.target.value)}
                  className={inputClass} rows="6" />
              </div>
            )}
          </div>

        </div>

        <div className="flex gap-3 mb-8 flex-wrap">
          <button onClick={handleCopy} className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${copied ? 'bg-green-500 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
            <Copy size={20} />
            {copied ? 'Copied! ✓' : 'Copy Prompt'}
          </button>
          <button onClick={handleReset} className="flex items-center gap-2 px-6 py-3 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 font-semibold">
            <RotateCcw size={20} />
            Clear Form
          </button>
        </div>

        <div className="bg-white rounded-lg border border-gray-300 p-6">
          <h3 className="text-xl font-bold mb-4">Generated Prompt Preview</h3>
          <div className="bg-gray-50 p-4 rounded-lg border max-h-96 overflow-auto">
            <pre className="text-xs text-gray-800 whitespace-pre-wrap font-mono">{generatePrompt()}</pre>
          </div>
        </div>

      </div>
    </div>
  );
}
