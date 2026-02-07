import { AgentMeta, AgentCategory, AgentType } from '../types';

export const AGENT_CATALOG: AgentMeta[] = [
  // Strategy & Planning
  {
    type: 'campaign-strategy',
    name: 'Campaign Strategy Agent',
    category: 'Strategy & Planning',
    description: 'Defines campaign objectives, target audiences, channel mix, and success metrics for marketing initiatives.',
    inputs: ['Business objectives', 'Historical performance data', 'Market research'],
    outputs: ['Campaign brief', 'Channel strategy', 'KPI framework'],
    icon: 'Target',
  },
  {
    type: 'journey-design',
    name: 'Journey Design Agent',
    category: 'Strategy & Planning',
    description: 'Maps customer journeys across touchpoints, identifying key moments and engagement opportunities.',
    inputs: ['Customer segments', 'Campaign brief', 'Channel capabilities'],
    outputs: ['Journey map', 'Touchpoint sequence', 'Trigger definitions'],
    icon: 'Route',
  },
  // Data & Audiences
  {
    type: 'twinx-audience',
    name: 'TwinX Audience Identification',
    category: 'Data & Audiences',
    description: 'Uses digital twin technology to identify and segment high-value audiences based on behavioral and demographic data.',
    inputs: ['Customer data lake', 'Behavioral signals', 'Product affinity scores'],
    outputs: ['Audience segments', 'Propensity models', 'Lookalike audiences'],
    icon: 'Users',
  },
  {
    type: 'next-best-action',
    name: 'Next Best Action / Offer Selection',
    category: 'Data & Audiences',
    description: 'Determines the optimal action or offer for each customer based on real-time context and predictive models.',
    inputs: ['Customer profile', 'Offer library', 'Interaction history'],
    outputs: ['Ranked offers', 'Action recommendations', 'Personalization parameters'],
    icon: 'Zap',
  },
  // ResonAIt (Content & Creative)
  {
    type: 'content-briefing',
    name: 'Content Briefing Agent',
    category: 'ResonAIt',
    description: 'Generates detailed content briefs based on campaign strategy, audience insights, and brand guidelines.',
    inputs: ['Campaign brief', 'Audience segments', 'Brand guidelines'],
    outputs: ['Content brief', 'Messaging framework', 'Tone of voice guide'],
    icon: 'FileText',
  },
  {
    type: 'content-generation',
    name: 'Content Generation Agent',
    category: 'ResonAIt',
    description: 'Creates marketing content including copy, subject lines, CTAs, and creative variations at scale.',
    inputs: ['Content brief', 'Brand assets', 'Channel specifications'],
    outputs: ['Ad copy variants', 'Email templates', 'Social content'],
    icon: 'PenTool',
  },
  {
    type: 'localization-personalization',
    name: 'Localization & Personalization Agent',
    category: 'ResonAIt',
    description: 'Adapts content for different markets, languages, and individual customer preferences.',
    inputs: ['Base content', 'Locale data', 'Personalization parameters'],
    outputs: ['Localized content', 'Personalized variants', 'Dynamic content blocks'],
    icon: 'Globe',
  },
  // Compliance & Risk
  {
    type: 'legal-regulatory-compliance',
    name: 'Legal & Regulatory Compliance Agent',
    category: 'Compliance & Risk',
    description: 'Reviews marketing materials against regulatory requirements (SEC, FINRA, CFPB, GDPR) and flags compliance risks.',
    inputs: ['Marketing content', 'Audience data usage', 'Channel plans'],
    outputs: ['Compliance report', 'Approval status', 'Required disclaimers'],
    icon: 'Scale',
  },
  {
    type: 'brand-comply',
    name: 'Brand Comply',
    category: 'Compliance & Risk',
    description: 'Ensures all content adheres to brand guidelines, visual identity standards, and tone of voice requirements.',
    inputs: ['Creative assets', 'Brand guidelines', 'Style guide'],
    outputs: ['Brand compliance score', 'Deviation report', 'Corrected assets'],
    icon: 'Shield',
  },
  {
    type: 'reputation-review',
    name: 'Reputation Review Agent',
    category: 'Compliance & Risk',
    description: 'Assesses potential reputational risks in messaging, imagery, and targeting strategies.',
    inputs: ['Campaign content', 'Target audiences', 'Public sentiment data'],
    outputs: ['Risk assessment', 'Sensitivity flags', 'Mitigation recommendations'],
    icon: 'Eye',
  },
  // Execution & Channels
  {
    type: 'email-orchestration',
    name: 'Email Orchestration Agent',
    category: 'Execution & Channels',
    description: 'Manages email campaign execution including list management, send scheduling, deliverability optimization.',
    inputs: ['Email content', 'Audience segments', 'Send schedule'],
    outputs: ['Campaign execution', 'Delivery metrics', 'Bounce/complaint reports'],
    icon: 'Mail',
  },
  {
    type: 'sms-push-orchestration',
    name: 'SMS/Push Orchestration Agent',
    category: 'Execution & Channels',
    description: 'Orchestrates SMS and push notification campaigns with frequency management and opt-out compliance.',
    inputs: ['Message content', 'Audience segments', 'Delivery windows'],
    outputs: ['SMS/Push delivery', 'Engagement metrics', 'Opt-out processing'],
    icon: 'Smartphone',
  },
  {
    type: 'web-personalization',
    name: 'Web Personalization Agent',
    category: 'Execution & Channels',
    description: 'Delivers personalized web experiences, landing pages, and on-site messaging based on visitor context.',
    inputs: ['Personalization rules', 'Visitor segments', 'Content variants'],
    outputs: ['Personalized pages', 'A/B test results', 'Engagement data'],
    icon: 'Monitor',
  },
  {
    type: 'media-buying',
    name: 'Media Buying & Biddable Media Agent',
    category: 'Execution & Channels',
    description: 'Manages programmatic, paid social, and search advertising with automated bid management and budget allocation.',
    inputs: ['Audience segments', 'Creative assets', 'Budget allocation'],
    outputs: ['Media plan execution', 'Spend reports', 'Performance data'],
    icon: 'DollarSign',
  },
  // Optimization & Analytics
  {
    type: 'twinx-experimentation',
    name: 'TwinX Experimentation Agent',
    category: 'Optimization & Analytics',
    description: 'Runs experiments using digital twin simulation to test strategies before live deployment.',
    inputs: ['Test hypotheses', 'Audience segments', 'Control parameters'],
    outputs: ['Experiment results', 'Statistical analysis', 'Recommendations'],
    icon: 'FlaskConical',
  },
  {
    type: 'performance-analytics',
    name: 'Performance Analytics & Insights Agent',
    category: 'Optimization & Analytics',
    description: 'Aggregates and analyzes campaign performance data to generate actionable insights and reports.',
    inputs: ['Campaign data', 'Channel metrics', 'Business KPIs'],
    outputs: ['Performance dashboards', 'Insight reports', 'Attribution analysis'],
    icon: 'BarChart3',
  },
  {
    type: 'automated-optimization',
    name: 'Automated Optimization Agent',
    category: 'Optimization & Analytics',
    description: 'Automatically tunes bids, budgets, segments, and content based on real-time performance signals.',
    inputs: ['Performance data', 'Optimization rules', 'Budget constraints'],
    outputs: ['Optimized parameters', 'Change log', 'Impact report'],
    icon: 'Settings',
  },
];

export const CATEGORY_COLORS: Record<AgentCategory, string> = {
  'Strategy & Planning': '#6366f1',
  'Data & Audiences': '#3b82f6',
  'ResonAIt': '#a855f7',
  'Compliance & Risk': '#10b981',
  'Execution & Channels': '#f59e0b',
  'Optimization & Analytics': '#ef4444',
};

export const CATEGORY_BG_COLORS: Record<AgentCategory, string> = {
  'Strategy & Planning': '#eef2ff',
  'Data & Audiences': '#eff6ff',
  'ResonAIt': '#faf5ff',
  'Compliance & Risk': '#ecfdf5',
  'Execution & Channels': '#fffbeb',
  'Optimization & Analytics': '#fef2f2',
};

export function getAgentMeta(type: AgentType): AgentMeta {
  return AGENT_CATALOG.find(a => a.type === type)!;
}

export function getAgentsByCategory(): Record<AgentCategory, AgentMeta[]> {
  const grouped: Record<string, AgentMeta[]> = {};
  for (const agent of AGENT_CATALOG) {
    if (!grouped[agent.category]) grouped[agent.category] = [];
    grouped[agent.category].push(agent);
  }
  return grouped as Record<AgentCategory, AgentMeta[]>;
}
