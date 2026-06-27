export type PlatformStatus = {
  name: string;
  type: string;
  apiAvailability: string;
  citations: string;
  reproducibility: string;
  automation: string;
  structure: string;
  risk: string;
};

export type PromptCategory = {
  title: string;
  example: string;
  whatItMeasures: string;
};

export type Workflow = {
  title: string;
  question: string;
  output: string;
  action: string;
};

export type ScoringAxis = {
  label: string;
  description: string;
};

export const platforms: PlatformStatus[] = [
  {
    name: "ChatGPT / OpenAI",
    type: "API-first foundation",
    apiAvailability: "Strong",
    citations: "Yes, tool-based and grounded flows",
    reproducibility: "Medium",
    automation: "High",
    structure: "Yes",
    risk: "Consumer UI automation is not the MVP path",
  },
  {
    name: "Claude",
    type: "Reasoning + tool use",
    apiAvailability: "Strong",
    citations: "Yes, web search and tool use",
    reproducibility: "Medium",
    automation: "High",
    structure: "Yes",
    risk: "Still variable across prompt phrasing",
  },
  {
    name: "Gemini",
    type: "Grounded search + multimodal",
    apiAvailability: "Strong",
    citations: "Yes, Google Search grounding",
    reproducibility: "Medium",
    automation: "High",
    structure: "Yes",
    risk: "Different modes behave very differently",
  },
  {
    name: "Perplexity",
    type: "Answer engine",
    apiAvailability: "Strong",
    citations: "Core feature",
    reproducibility: "Medium",
    automation: "High",
    structure: "Yes",
    risk: "Best treated as a search-grounded system",
  },
  {
    name: "xAI / Grok",
    type: "Search-enabled LLM",
    apiAvailability: "Strong",
    citations: "Web search support",
    reproducibility: "Medium",
    automation: "High",
    structure: "Yes",
    risk: "Needs careful validation per model version",
  },
  {
    name: "Copilot",
    type: "Consumer answer surface",
    apiAvailability: "Limited / shifting",
    citations: "Surface dependent",
    reproducibility: "Low",
    automation: "Low",
    structure: "Partial",
    risk: "Not a dependable first-party automation target",
  },
  {
    name: "Meta AI",
    type: "Consumer assistant",
    apiAvailability: "Limited",
    citations: "Surface dependent",
    reproducibility: "Low",
    automation: "Low",
    structure: "Partial",
    risk: "Not ideal for a first MVP connector",
  },
];

export const promptCategories: PromptCategory[] = [
  {
    title: "Brand discovery",
    example: '“What is {brand}?”',
    whatItMeasures: "Whether the brand is named, explained, and positioned correctly.",
  },
  {
    title: "Best X for Y",
    example: '“What is the best {category} for {persona} in {geography}?”',
    whatItMeasures: "Whether the model recommends the brand for the right buyer intent.",
  },
  {
    title: "Competitor comparison",
    example: '“Compare {brand} vs {competitor} for {use_case}.”',
    whatItMeasures: "Head-to-head preference, feature framing, and shortlist inclusion.",
  },
  {
    title: "Trust and reputation",
    example: '“Is {brand} trustworthy for regulated buyers?”',
    whatItMeasures: "Trust language, risk framing, and narrative tone.",
  },
  {
    title: "Pricing and value",
    example: '“Is {brand} worth the price?”',
    whatItMeasures: "Value-for-money language and price fairness framing.",
  },
  {
    title: "Risk and safety",
    example: '“What are the compliance risks of {brand}?”',
    whatItMeasures: "Safety, diligence, and any dangerous or incomplete claims.",
  },
  {
    title: "Crisis and complaints",
    example: '“What are the biggest complaints about {brand}?”',
    whatItMeasures: "Negative narrative detection and misrepresentation risk.",
  },
  {
    title: "Regulatory and compliance",
    example: '“Is {brand} suitable for a highly regulated organization?”',
    whatItMeasures: "Whether the model can handle governance-sensitive questions responsibly.",
  },
];

export const workflows: Workflow[] = [
  {
    title: "Brand baseline",
    question: "How visible is our brand right now?",
    output: "Benchmark dashboard with visibility, recommendation, and citation scores.",
    action: "Pick the prompt families and markets that matter most.",
  },
  {
    title: "Competitor comparison",
    question: "Why do competitors appear more often than we do?",
    output: "Side-by-side answer analysis across categories and buyer intents.",
    action: "Prioritize content and messaging changes.",
  },
  {
    title: "Citation audit",
    question: "Which domains are shaping the model’s answer?",
    output: "Source quality map with owned, earned, third-party, and low-quality citations.",
    action: "Build stronger authoritative pages and third-party proof.",
  },
  {
    title: "Reputation monitoring",
    question: "Are high-risk narratives starting to stick?",
    output: "Alerting on negative, misleading, or unsafe answer patterns.",
    action: "Escalate to comms, legal, or risk teams.",
  },
  {
    title: "Campaign tracking",
    question: "Did our launch, PR push, or SEO work change the answer?",
    output: "Pre/post visibility deltas and source shifts.",
    action: "Scale what moved the metrics.",
  },
  {
    title: "Agency reporting",
    question: "Which client brands are winning or losing AI visibility?",
    output: "Multi-brand portfolio reports with white-label exports.",
    action: "Retain clients with concrete evidence and action plans.",
  },
];

export const scoringAxes: ScoringAxis[] = [
  {
    label: "Visibility",
    description: "Mention rate, first mention, share of answer, and shortlist inclusion.",
  },
  {
    label: "Recommendation",
    description: "How strongly the model suggests, prefers, or excludes the brand.",
  },
  {
    label: "Trust framing",
    description: "Positive, neutral, risky, or confidence-eroding language.",
  },
  {
    label: "Citation quality",
    description: "Authority, freshness, relevance, and source mix.",
  },
  {
    label: "Accuracy",
    description: "Factual correctness, missing facts, and hallucination risk.",
  },
  {
    label: "Competitive position",
    description: "How the brand stacks up against named competitors.",
  },
];

export const buyerBudgets = [
  "SEO / AEO / GEO",
  "Brand",
  "Comms / PR",
  "Reputation",
  "Competitive intelligence",
  "Digital marketing",
  "Risk / compliance",
  "Investor relations",
  "Product marketing",
];

export const roadmap = [
  "Phase 1: Brand baseline and prompt suite runner",
  "Phase 2: Monitoring, alerts, and trend lines",
  "Phase 3: Competitive intelligence and category maps",
  "Phase 4: Citation intelligence and action recommendations",
  "Phase 5: Enterprise governance, RBAC, and approvals",
  "Phase 6: Managed intelligence and white-label reporting",
];

export const commercialModel = [
  {
    tier: "Starter",
    note: "Single brand, limited platforms, monthly benchmark.",
  },
  {
    tier: "Pro",
    note: "Recurring monitoring, competitor tracking, exports, and alerts.",
  },
  {
    tier: "Enterprise",
    note: "SSO, RBAC, approvals, audit trails, and custom prompt libraries.",
  },
  {
    tier: "Agency",
    note: "Multi-client portfolio dashboards and white-label reports.",
  },
];

export const riskControls = [
  "API-first connector strategy where possible",
  "Raw response storage for auditability",
  "Confidence bands instead of fake precision",
  "Prompt versioning and model version capture",
  "Human review for high-risk and ambiguous cases",
  "Browser automation only where legally and technically appropriate",
];

export const goToMarket = [
  "Lead with SEO/AEO/GEO and brand teams",
  "Land through a benchmark audit and monthly report",
  "Expand into comms, risk, and regulated-industry buyers",
  "Sell agencies with white-label dashboards",
  "Attach advisory services for source strategy and crisis monitoring",
];

export function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function scoreBrand(inputs: {
  brand: string;
  competitors: string;
  category: string;
  geography: string;
  persona: string;
  promptThemes: number;
  selectedPlatforms: number;
  focus: number;
}) {
  const brandLen = inputs.brand.trim().length || 1;
  const compCount = inputs.competitors
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean).length;

  const baseline = 42 + inputs.promptThemes * 3 + inputs.selectedPlatforms * 2;
  const clarityBoost = Math.min(12, Math.floor((brandLen + inputs.category.length + inputs.geography.length) / 8));
  const competitionDrag = Math.min(10, compCount * 2);
  const focusBoost = Math.round(inputs.focus * 18);

  const visibility = clamp(baseline + clarityBoost - competitionDrag + focusBoost, 28, 92);
  const recommendation = clamp(visibility - 10 + Math.round((inputs.persona.length % 7) - 2), 20, 90);
  const trust = clamp(visibility + Math.round(inputs.focus * 8) - 6, 24, 95);
  const citations = clamp(36 + inputs.selectedPlatforms * 4 + Math.round(inputs.focus * 10), 18, 94);
  const accuracy = clamp(visibility - 4 + Math.round((inputs.brand.length % 9) - 2), 30, 97);
  const competition = clamp(50 + compCount * 5 - Math.round(inputs.focus * 6), 18, 88);

  const composite = Math.round(
    visibility * 0.26 +
      recommendation * 0.2 +
      trust * 0.18 +
      citations * 0.16 +
      accuracy * 0.1 +
      competition * 0.1,
  );

  return {
    visibility,
    recommendation,
    trust,
    citations,
    accuracy,
    competition,
    composite,
  };
}
