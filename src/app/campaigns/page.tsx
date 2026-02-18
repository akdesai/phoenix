"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Megaphone,
  TrendingUp,
  DollarSign,
  Users,
  MousePointerClick,
  Eye,
  Pencil,
  MoreHorizontal,
  Calendar,
} from "lucide-react";
import { campaigns } from "@/lib/data";
import { Campaign, CampaignStatus, CampaignChannel } from "@/types";

const statusColors: Record<CampaignStatus, string> = {
  active: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  draft: "text-gray-400 bg-gray-400/10 border-gray-400/20",
  paused: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  completed: "text-violet-400 bg-violet-400/10 border-violet-400/20",
};

const channelColors: Record<CampaignChannel, string> = {
  email: "text-blue-400 bg-blue-400/10",
  social: "text-pink-400 bg-pink-400/10",
  paid: "text-amber-400 bg-amber-400/10",
  seo: "text-emerald-400 bg-emerald-400/10",
  content: "text-violet-400 bg-violet-400/10",
};

function CampaignCard({ campaign }: { campaign: Campaign }) {
  const budgetPct = campaign.budget > 0 ? Math.round((campaign.spent / campaign.budget) * 100) : 0;
  const ctr = campaign.impressions > 0 ? ((campaign.clicks / campaign.impressions) * 100).toFixed(1) : "0";
  const convRate = campaign.clicks > 0 ? ((campaign.conversions / campaign.clicks) * 100).toFixed(1) : "0";

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0 mr-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[10px] font-medium border rounded-full px-2 py-0.5 ${statusColors[campaign.status]}`}>
              {campaign.status}
            </span>
            <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 capitalize ${channelColors[campaign.channel]}`}>
              {campaign.channel}
            </span>
          </div>
          <h3 className="font-semibold text-gray-100 mt-2 truncate">{campaign.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{campaign.description}</p>
        </div>
        <button className="text-gray-500 hover:text-gray-300 p-1 rounded transition-colors">
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* Budget bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Budget used</span>
          <span>${campaign.spent.toLocaleString()} / ${campaign.budget.toLocaleString()}</span>
        </div>
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${budgetPct > 90 ? "bg-red-500" : budgetPct > 70 ? "bg-amber-500" : "bg-violet-600"}`}
            style={{ width: `${Math.min(budgetPct, 100)}%` }}
          />
        </div>
        <div className="text-right text-[10px] text-gray-600 mt-0.5">{budgetPct}%</div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {[
          { label: "Leads", value: campaign.leads.toLocaleString(), icon: Users },
          { label: "Conv.", value: campaign.conversions, icon: MousePointerClick },
          { label: "CTR", value: `${ctr}%`, icon: Eye },
          { label: "Conv.R", value: `${convRate}%`, icon: TrendingUp },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-gray-800/50 rounded-lg p-2 text-center">
            <Icon size={12} className="text-gray-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-white">{value}</p>
            <p className="text-[10px] text-gray-600">{label}</p>
          </div>
        ))}
      </div>

      {/* Date & actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Calendar size={11} />
          <span>{campaign.startDate} → {campaign.endDate}</span>
        </div>
        <div className="flex items-center gap-1">
          <button className="p-1.5 text-gray-500 hover:text-violet-400 hover:bg-violet-400/10 rounded-lg transition-colors">
            <Eye size={14} />
          </button>
          <button className="p-1.5 text-gray-500 hover:text-violet-400 hover:bg-violet-400/10 rounded-lg transition-colors">
            <Pencil size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CampaignsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "all">("all");
  const [channelFilter, setChannelFilter] = useState<CampaignChannel | "all">("all");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = campaigns.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    const matchChannel = channelFilter === "all" || c.channel === channelFilter;
    return matchSearch && matchStatus && matchChannel;
  });

  const totalBudget = campaigns.reduce((a, c) => a + c.budget, 0);
  const totalSpent = campaigns.reduce((a, c) => a + c.spent, 0);
  const totalLeads = campaigns.reduce((a, c) => a + c.leads, 0);
  const totalConversions = campaigns.reduce((a, c) => a + c.conversions, 0);

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Campaigns", value: campaigns.length, icon: Megaphone, color: "text-violet-400" },
          { label: "Total Budget", value: `$${totalBudget.toLocaleString()}`, icon: DollarSign, color: "text-amber-400" },
          { label: "Total Leads", value: totalLeads.toLocaleString(), icon: Users, color: "text-blue-400" },
          { label: "Total Conversions", value: totalConversions, icon: MousePointerClick, color: "text-emerald-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center ${color}`}>
              <Icon size={16} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-lg font-bold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters & actions */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 flex-1 max-w-xs">
          <Search size={14} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search campaigns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-gray-300 placeholder-gray-600 outline-none w-full"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as CampaignStatus | "all")}
            className="bg-gray-900 border border-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 outline-none cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="paused">Paused</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value as CampaignChannel | "all")}
            className="bg-gray-900 border border-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 outline-none cursor-pointer"
          >
            <option value="all">All Channels</option>
            <option value="email">Email</option>
            <option value="social">Social</option>
            <option value="paid">Paid</option>
            <option value="seo">SEO</option>
            <option value="content">Content</option>
          </select>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          {(["grid", "list"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                view === v ? "bg-violet-600 text-white" : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
              }`}
            >
              {v === "grid" ? "Grid" : "List"}
            </button>
          ))}
          <button className="ml-2 flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">
            <Plus size={14} />
            New Campaign
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="text-xs text-gray-500">
        Showing {filtered.length} of {campaigns.length} campaigns
        {totalSpent > 0 && (
          <span className="ml-3 text-gray-600">
            • ${totalSpent.toLocaleString()} of ${totalBudget.toLocaleString()} budget used ({Math.round((totalSpent / totalBudget) * 100)}%)
          </span>
        )}
      </div>

      {/* Campaign grid */}
      {view === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((c) => <CampaignCard key={c.id} campaign={c} />)}
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-800">
              <tr className="text-xs text-gray-500">
                <th className="text-left px-5 py-3">Campaign</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Channel</th>
                <th className="text-right px-4 py-3">Budget</th>
                <th className="text-right px-4 py-3">Leads</th>
                <th className="text-right px-4 py-3">Conv.</th>
                <th className="text-right px-4 py-3">Dates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-5 py-3">
                    <p className="font-medium text-gray-200">{c.name}</p>
                    <p className="text-xs text-gray-500 truncate max-w-[200px]">{c.description}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-medium border rounded-full px-2 py-0.5 ${statusColors[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-medium rounded-full px-2 py-0.5 capitalize ${channelColors[c.channel]}`}>
                      {c.channel}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-300">${c.spent.toLocaleString()} / ${c.budget.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-gray-300">{c.leads.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-gray-300">{c.conversions}</td>
                  <td className="px-4 py-3 text-right text-gray-500 text-xs">{c.startDate}<br />{c.endDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <Megaphone size={32} className="mx-auto mb-3 text-gray-700" />
          <p className="font-medium">No campaigns found</p>
          <p className="text-sm text-gray-600 mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
