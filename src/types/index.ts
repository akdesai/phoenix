export type BusinessLine = 'Retail Banking' | 'Small Business' | 'Wealth Management' | 'Corporate & IB';

export type ProgramStatus = 'Draft' | 'Simulated' | 'Live';

export type AgentCategory =
  | 'Strategy & Planning'
  | 'Data & Audiences'
  | 'ResonAIt'
  | 'Compliance & Risk'
  | 'Execution & Channels'
  | 'Optimization & Analytics';

export type AgentType =
  | 'campaign-strategy'
  | 'journey-design'
  | 'twinx-audience'
  | 'next-best-action'
  | 'content-briefing'
  | 'content-generation'
  | 'localization-personalization'
  | 'legal-regulatory-compliance'
  | 'brand-comply'
  | 'reputation-review'
  | 'email-orchestration'
  | 'sms-push-orchestration'
  | 'web-personalization'
  | 'media-buying'
  | 'twinx-experimentation'
  | 'performance-analytics'
  | 'automated-optimization';

export type NodeStatus = 'not-configured' | 'valid' | 'warning' | 'error';

export interface AgentMeta {
  type: AgentType;
  name: string;
  category: AgentCategory;
  description: string;
  inputs: string[];
  outputs: string[];
  icon: string;
}

export interface AgentNode {
  id: string;
  type: AgentType;
  displayName: string;
  position: { x: number; y: number };
  configuration: Record<string, unknown>;
  status: NodeStatus;
}

export interface Connection {
  id: string;
  sourceAgentId: string;
  sourcePort?: string;
  targetAgentId: string;
  targetPort?: string;
  label?: string;
}

export interface Program {
  id: string;
  name: string;
  businessLine: BusinessLine;
  objective: string;
  status: ProgramStatus;
  createdAt: string;
  updatedAt: string;
  agents: AgentNode[];
  connections: Connection[];
}

export interface DependencyRule {
  agentType: AgentType;
  requiredPredecessors: AgentType[][];
  optionalPredecessors: AgentType[];
  disallowedDirectPredecessors: AgentType[];
  message: string;
}

export interface ValidationError {
  agentId: string;
  agentName: string;
  rule: string;
  severity: 'error' | 'warning';
  message: string;
}

export interface AgentConversation {
  id: string;
  agentType: AgentType;
  messages: ChatMessage[];
  createdAt: string;
  projectName?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: string;
  attachments?: string[];
}

export interface MockMetric {
  date: string;
  conversions: number;
  ctr: number;
  roas: number;
}

export interface InsightCard {
  id: string;
  agentType: AgentType;
  segment: string;
  message: string;
  metric?: string;
  change?: string;
}
