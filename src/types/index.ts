// ─── Campaign ────────────────────────────────────────────────────────────────

export type CampaignStatus = "draft" | "active" | "paused" | "completed";
export type CampaignChannel = "email" | "social" | "paid" | "seo" | "content";

export interface Campaign {
  id: string;
  name: string;
  description: string;
  status: CampaignStatus;
  channel: CampaignChannel;
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  leads: number;
  conversions: number;
  impressions: number;
  clicks: number;
  createdAt: string;
}

// ─── Contact ─────────────────────────────────────────────────────────────────

export type ContactStage = "lead" | "prospect" | "opportunity" | "customer" | "churned";

export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  phone: string;
  stage: ContactStage;
  score: number;
  tags: string[];
  source: string;
  owner: string;
  lastActivity: string;
  createdAt: string;
}

// ─── Email Sequence ──────────────────────────────────────────────────────────

export type EmailStatus = "draft" | "active" | "paused" | "archived";

export interface EmailStep {
  id: string;
  subject: string;
  body: string;
  delayDays: number;
  opens: number;
  clicks: number;
  replies: number;
}

export interface EmailSequence {
  id: string;
  name: string;
  description: string;
  status: EmailStatus;
  steps: EmailStep[];
  enrolled: number;
  completed: number;
  openRate: number;
  clickRate: number;
  replyRate: number;
  createdAt: string;
}

// ─── Analytics ───────────────────────────────────────────────────────────────

export interface MetricDataPoint {
  date: string;
  value: number;
}

export interface ChannelMetrics {
  channel: CampaignChannel;
  leads: number;
  conversions: number;
  spend: number;
  revenue: number;
  roas: number;
}
