import {
  Target, Route, Users, Zap, FileText, PenTool, Globe,
  Scale, Shield, Eye, Mail, Smartphone, Monitor, DollarSign,
  FlaskConical, BarChart3, Settings,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Target, Route, Users, Zap, FileText, PenTool, Globe,
  Scale, Shield, Eye, Mail, Smartphone, Monitor, DollarSign,
  FlaskConical, BarChart3, Settings,
};

export default function AgentIcon({ icon, className = 'w-5 h-5' }: { icon: string; className?: string }) {
  const Icon = iconMap[icon] || Target;
  return <Icon className={className} />;
}
