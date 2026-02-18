"use client";

import { useState } from "react";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  MousePointerClick,
  Eye,
  BarChart3,
} from "lucide-react";
import { leadsData, conversionsData, revenueData, channelMetrics } from "@/lib/data";

type Range = "7d" | "14d" | "30d";

function MiniChart({ data, color }: { data: { date: string; value: number }[]; color: string }) {
  const values = data.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const width = 100;
  const height = 40;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y = height - ((v - min) / range) * height;
    return `${x},${y}`;
  });
  const polyline = pts.join(" ");
  // Fill area
  const area = `${pts[0].split(",")[0]},${height} ${polyline} ${pts[pts.length - 1].split(",")[0]},${height}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-10" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#grad-${color})`} />
      <polyline points={polyline} fill="none" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

function MetricCard({
  label,
  data,
  format,
  icon: Icon,
  color,
  svgColor,
}: {
  label: string;
  data: { date: string; value: number }[];
  format: (v: number) => string;
  icon: React.ElementType;
  color: string;
  svgColor: string;
}) {
  const vals = data.map((d) => d.value);
  const total = vals.reduce((a, b) => a + b, 0);
  const mid = Math.floor(vals.length / 2);
  const firstHalf = vals.slice(0, mid).reduce((a, b) => a + b, 0);
  const secondHalf = vals.slice(mid).reduce((a, b) => a + b, 0);
  const changePct = firstHalf > 0 ? Math.round(((secondHalf - firstHalf) / firstHalf) * 100) : 0;
  const up = changePct >= 0;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center`}>
            <Icon size={15} className="text-gray-900" />
          </div>
          <span className="text-sm text-gray-400">{label}</span>
        </div>
        <span className={`text-xs font-medium flex items-center gap-0.5 ${up ? "text-emerald-400" : "text-red-400"}`}>
          {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {up ? "+" : ""}{changePct}%
        </span>
      </div>
      <p className="text-2xl font-bold text-gray-900 mb-3">{format(total)}</p>
      <MiniChart data={data} color={svgColor} />
    </div>
  );
}

export default function AnalyticsPage() {
  const [range, setRange] = useState<Range>("30d");
  const days = range === "7d" ? 7 : range === "14d" ? 14 : 30;

  const sliceData = (arr: { date: string; value: number }[]) => arr.slice(-days);
  const leads = sliceData(leadsData);
  const conversions = sliceData(conversionsData);
  const revenue = sliceData(revenueData);

  const totalRevenue = revenue.reduce((a, d) => a + d.value, 0);
  const totalLeads = leads.reduce((a, d) => a + d.value, 0);
  const totalConv = conversions.reduce((a, d) => a + d.value, 0);
  const totalSpend = channelMetrics.reduce((a, c) => a + c.spend, 0);
  const overallROAS = totalSpend > 0 ? (totalRevenue / totalSpend).toFixed(2) : "0";

  const fmt = (n: number) => n.toLocaleString();
  const fmtMoney = (n: number) => `$${n.toLocaleString()}`;

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Performance Analytics</h2>
          <p className="text-sm text-gray-400">Track your marketing performance across all channels</p>
        </div>
        <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg p-1">
          {(["7d", "14d", "30d"] as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 text-xs rounded-md font-medium transition-colors ${
                range === r ? "bg-violet-600 text-white" : "text-gray-400 hover:text-gray-800"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Revenue" data={revenue} format={fmtMoney} icon={DollarSign} color="bg-emerald-600" svgColor="#34d399" />
        <MetricCard label="Leads" data={leads} format={fmt} icon={Users} color="bg-blue-600" svgColor="#60a5fa" />
        <MetricCard label="Conversions" data={conversions} format={fmt} icon={MousePointerClick} color="bg-violet-600" svgColor="#a78bfa" />
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-amber-600 flex items-center justify-center">
              <TrendingUp size={15} className="text-gray-900" />
            </div>
            <span className="text-sm text-gray-400">Overall ROAS</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mb-1">{overallROAS}x</p>
          <p className="text-xs text-gray-400">${totalSpend.toLocaleString()} total spend</p>
          <div className="mt-3 h-10 flex items-end gap-0.5">
            {channelMetrics.map((m) => (
              <div
                key={m.channel}
                className="flex-1 rounded-sm bg-amber-500/40"
                style={{ height: `${(m.roas / 8) * 100}%` }}
                title={`${m.channel}: ${m.roas}x`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Sparkline chart (CSS-based) */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Daily Trend – Last {days} Days</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Leads", data: leads, color: "#60a5fa" },
            { label: "Conversions", data: conversions, color: "#a78bfa" },
            { label: "Revenue ($)", data: revenue, color: "#34d399" },
          ].map(({ label, data, color }) => {
            const max = Math.max(...data.map((d) => d.value));
            return (
              <div key={label}>
                <p className="text-sm text-gray-400 mb-3">{label}</p>
                <div className="flex items-end gap-0.5 h-20">
                  {data.map((d, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity cursor-default"
                      style={{
                        height: `${max > 0 ? (d.value / max) * 100 : 0}%`,
                        backgroundColor: color,
                        minHeight: "2px",
                      }}
                      title={`${d.date}: ${d.value}`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>{data[0]?.date.slice(5)}</span>
                  <span>{data[data.length - 1]?.date.slice(5)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Channel breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 size={16} className="text-violet-400" />
            <h3 className="font-semibold text-gray-900">Channel Breakdown</h3>
          </div>
          <div className="space-y-4">
            {channelMetrics.map((m) => {
              const maxRevenue = Math.max(...channelMetrics.map((c) => c.revenue));
              const pct = Math.round((m.revenue / maxRevenue) * 100);
              return (
                <div key={m.channel}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-700 capitalize font-medium">{m.channel}</span>
                    <span className="text-gray-400">${m.revenue.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-violet-600 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-emerald-400 w-12 text-right">{m.roas}x</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Eye size={16} className="text-blue-400" />
            <h3 className="font-semibold text-gray-900">Channel Metrics Table</h3>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-gray-400 border-b border-gray-200">
                <th className="text-left pb-2">Channel</th>
                <th className="text-right pb-2">Leads</th>
                <th className="text-right pb-2">Conv.</th>
                <th className="text-right pb-2">Spend</th>
                <th className="text-right pb-2">Revenue</th>
                <th className="text-right pb-2">ROAS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {channelMetrics.sort((a, b) => b.roas - a.roas).map((m) => (
                <tr key={m.channel}>
                  <td className="py-2.5 capitalize text-gray-700 font-medium">{m.channel}</td>
                  <td className="py-2.5 text-right text-gray-400">{m.leads.toLocaleString()}</td>
                  <td className="py-2.5 text-right text-gray-400">{m.conversions}</td>
                  <td className="py-2.5 text-right text-gray-400">${m.spend.toLocaleString()}</td>
                  <td className="py-2.5 text-right text-gray-700">${m.revenue.toLocaleString()}</td>
                  <td className="py-2.5 text-right">
                    <span className={`font-semibold ${m.roas >= 4 ? "text-emerald-400" : m.roas >= 3 ? "text-amber-400" : "text-red-400"}`}>
                      {m.roas}x
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-gray-300">
              <tr>
                <td className="py-2 text-xs font-semibold text-gray-400">Total</td>
                <td className="py-2 text-right text-xs font-semibold text-gray-700">{channelMetrics.reduce((a, c) => a + c.leads, 0).toLocaleString()}</td>
                <td className="py-2 text-right text-xs font-semibold text-gray-700">{channelMetrics.reduce((a, c) => a + c.conversions, 0)}</td>
                <td className="py-2 text-right text-xs font-semibold text-gray-700">${totalSpend.toLocaleString()}</td>
                <td className="py-2 text-right text-xs font-semibold text-gray-700">${channelMetrics.reduce((a, c) => a + c.revenue, 0).toLocaleString()}</td>
                <td className="py-2 text-right text-xs font-semibold text-emerald-400">{overallROAS}x</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Top performing stats */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h3 className="font-semibold text-gray-900 mb-4">Key Insights – Last {days} Days</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Leads", value: fmt(totalLeads), sub: `${days}d period` },
            { label: "Total Conversions", value: fmt(totalConv), sub: `${((totalConv / totalLeads) * 100).toFixed(1)}% rate` },
            { label: "Total Revenue", value: fmtMoney(totalRevenue), sub: `${days}d period` },
            { label: "Cost per Conversion", value: totalConv > 0 ? `$${Math.round(totalSpend / totalConv)}` : "N/A", sub: "avg across channels" },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-gray-100/50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">{label}</p>
              <p className="text-xl font-bold text-gray-900">{value}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
