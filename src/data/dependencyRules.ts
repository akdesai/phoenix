import { DependencyRule, AgentType } from '../types';

export const DEPENDENCY_RULES: DependencyRule[] = [
  // Compliance before execution: Media Buying needs compliance upstream
  {
    agentType: 'media-buying',
    requiredPredecessors: [['legal-regulatory-compliance', 'brand-comply', 'reputation-review']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Media Buying requires at least one Compliance agent (Legal & Regulatory, Brand Comply, or Reputation Review) upstream in the workflow.',
  },
  // Email needs compliance if using personalized content
  {
    agentType: 'email-orchestration',
    requiredPredecessors: [['legal-regulatory-compliance', 'brand-comply', 'reputation-review']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Email Orchestration requires at least one Compliance agent upstream when using personalized content.',
  },
  // SMS/Push needs compliance
  {
    agentType: 'sms-push-orchestration',
    requiredPredecessors: [['legal-regulatory-compliance', 'brand-comply', 'reputation-review']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'SMS/Push Orchestration requires at least one Compliance agent upstream.',
  },
  // Web Personalization needs compliance
  {
    agentType: 'web-personalization',
    requiredPredecessors: [['legal-regulatory-compliance', 'brand-comply', 'reputation-review']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Web Personalization requires at least one Compliance agent upstream.',
  },
  // Data before execution: Audience segmentation before messaging/media
  {
    agentType: 'email-orchestration',
    requiredPredecessors: [['twinx-audience']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Email Orchestration requires Audience Identification (TwinX) upstream.',
  },
  {
    agentType: 'sms-push-orchestration',
    requiredPredecessors: [['twinx-audience']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'SMS/Push Orchestration requires Audience Identification (TwinX) upstream.',
  },
  {
    agentType: 'media-buying',
    requiredPredecessors: [['twinx-audience']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Media Buying requires Audience Identification (TwinX) upstream.',
  },
  {
    agentType: 'web-personalization',
    requiredPredecessors: [['twinx-audience']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Web Personalization requires Audience Identification (TwinX) upstream.',
  },
  // NBA before Content Generation when offers are used
  {
    agentType: 'content-generation',
    requiredPredecessors: [],
    optionalPredecessors: ['next-best-action'],
    disallowedDirectPredecessors: [],
    message: 'Content Generation should have Next Best Action upstream when offers are used.',
  },
  // Automated Optimization needs execution upstream
  {
    agentType: 'automated-optimization',
    requiredPredecessors: [['email-orchestration', 'sms-push-orchestration', 'web-personalization', 'media-buying']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Automated Optimization requires at least one Execution agent upstream.',
  },
  // Performance Analytics should be downstream of execution
  {
    agentType: 'performance-analytics',
    requiredPredecessors: [['email-orchestration', 'sms-push-orchestration', 'web-personalization', 'media-buying']],
    optionalPredecessors: [],
    disallowedDirectPredecessors: [],
    message: 'Performance Analytics requires at least one Execution agent upstream.',
  },
];

export const EXECUTION_AGENTS: AgentType[] = [
  'email-orchestration',
  'sms-push-orchestration',
  'web-personalization',
  'media-buying',
];

export const COMPLIANCE_AGENTS: AgentType[] = [
  'legal-regulatory-compliance',
  'brand-comply',
  'reputation-review',
];
