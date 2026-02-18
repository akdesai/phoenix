import {
  TrendingUp,
  TrendingDown,
  Users,
  Megaphone,
  DollarSign,
  Mail,
  MousePointerClick,
  ArrowUpRight,
} from "lucide-react";
import { dashboardStats, campaigns, contacts, channelMetrics } from "@/lib/data";

function StatCard({
  label,
  value,
  change,
  prefix = "",
  suffix = "",
  icon: Icon,
}: {
  label: string;
  value: number;
  change: number;
  prefix?: string;
  suffix?: string;
  icon: React.ElementType;
}) {
  const up = change >= 0;
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-900">
            {prefix}{value.toLocaleString()}{suffix}
          </p>
        </div>
        <div className="w-10 h-10 rounded-lg bg-violet-600/15 flex items-center justify-center">
          <Icon size={18} className="text-violet-400" />
        </div>
      </div>
      <div className={`mt-3 flex items-center gap-1 text-xs font-medium ${up ? "text-emerald-400" : "text-red-400"}`}>
        {up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        <span>{up ? "+" : ""}{change}% vs last month</span>
      </div>
    </div>
  );
}

function statusColor(s: string) {
  return ({
    active: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    draft: "text-gray-400 bg-gray-400/10 border-gray-400/20",
    paused: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    completed: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  } as Record<string, string>)[s] ?? "text-gray-400 bg-gray-400/10";
}

function stageColor(s: string) {
  return ({
    lead: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    prospect: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    opportunity: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    customer: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    churned: "text-red-400 bg-red-400/10 border-red-400/20",
  } as Record<string, string>)[s] ?? "text-gray-400 bg-gray-400/10";
}

export default function DashboardPage() {
  const stats = dashboardStats;
  const recentCampaigns = campaigns.slice(0, 4);
  const recentContacts = contacts.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Good morning, Alex 👋</h2>
        <p className="text-gray-400 text-sm mt-1">Here&apos;s what&apos;s happening with your marketing today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Leads" value={stats.totalLeads.value} change={stats.totalLeads.change} icon={Users} />
        <StatCard label="Conversions" value={stats.totalConversions.value} change={stats.totalConversions.change} icon={MousePointerClick} />
        <StatCard label="Revenue" value={stats.revenue.value} change={stats.revenue.change} prefix="$" icon={DollarSign} />
        <StatCard label="Active Campaigns" value={stats.activeCampaigns.value} change={stats.activeCampaigns.change} icon={Megaphone} />
        <StatCard label="Conv. Rate" value={stats.avgConversionRate.value} change={stats.avgConversionRate.change} suffix="%" icon={TrendingUp} />
        <StatCard label="Email Open Rate" value={stats.emailOpenRate.value} change={stats.emailOpenRate.change} suffix="%" icon={Mail} />
      </div>

      {/* Channel Performance + Recent Campaigns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Channel Performance</h3>
            <a href="/analytics" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
              Full report <ArrowUpRight size={12} />
            </a>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-gray-200">
                <th className="text-left pb-2">Channel</th>
                <th className="text-right pb-2">Leads</th>
                <th className="text-right pb-2">Conv.</th>
                <th className="text-right pb-2">ROAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {channelMetrics.map((m) => (
                <tr key={m.channel}>
                  <td className="py-2.5 capitalize text-gray-700 font-medium">{m.channel}</td>
                  <td className="py-2.5 text-right text-gray-400">{m.leads.toLocaleString()}</td>
                  <td className="py-2.5 text-right text-gray-400">{m.conversions}</td>
                  <td className="py-2.5 text-right text-emerald-400 font-medium">{m.roas}x</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Campaigns</h3>
            <a href="/campaigns" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </a>
          </div>
          <div className="space-y-3">
            {recentCampaigns.map((c) => {
              const pct = c.budget > 0 ? Math.round((c.spent / c.budget) * 100) : 0;
              return (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-gray-800 truncate">{c.name}</p>
                      <span className={`text-[10px] font-medium border rounded-full px-2 py-0.5 shrink-0 ${statusColor(c.status)}`}>
                        {c.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-violet-600 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">{pct}%</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-medium text-gray-900">{c.leads.toLocaleString()}</p>
                    <p className="text-[11px] text-gray-400">leads</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Contacts */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Recent Contacts</h3>
          <a href="/contacts" className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1">
            View all <ArrowUpRight size={12} />
          </a>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-xs text-gray-400 border-b border-gray-200">
              <th className="text-left pb-2">Name</th>
              <th className="text-left pb-2 hidden md:table-cell">Company</th>
              <th className="text-left pb-2 hidden lg:table-cell">Stage</th>
              <th className="text-right pb-2">Score</th>
              <th className="text-right pb-2 hidden md:table-cell">Last Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recentContacts.map((c) => (
              <tr key={c.id}>
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                      {c.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{c.name}</p>
                      <p className="text-[11px] text-gray-400">{c.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-gray-400 hidden md:table-cell">{c.company}</td>
                <td className="py-3 hidden lg:table-cell">
                  <span className={`text-[10px] font-medium border rounded-full px-2 py-0.5 capitalize ${stageColor(c.stage)}`}>
                    {c.stage}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <span className={`font-semibold ${c.score >= 80 ? "text-emerald-400" : c.score >= 50 ? "text-amber-400" : "text-red-400"}`}>
                    {c.score}
                  </span>
                </td>
                <td className="py-3 text-right text-gray-400 text-xs hidden md:table-cell">{c.lastActivity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
