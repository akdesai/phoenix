"use client";

import { useState } from "react";
import {
  Plus,
  Mail,
  Users,
  ChevronDown,
  ChevronRight,
  Play,
  Pause,
  Archive,
  MoreHorizontal,
  Clock,
  MousePointerClick,
  MessageSquare,
  Eye,
  ArrowRight,
} from "lucide-react";
import { emailSequences } from "@/lib/data";
import { EmailSequence, EmailStatus } from "@/types";

const statusColors: Record<EmailStatus, string> = {
  active: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  draft: "text-gray-400 bg-gray-400/10 border-gray-400/20",
  paused: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  archived: "text-red-400 bg-red-400/10 border-red-400/20",
};

function RateBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-500">{label}</span>
        <span className={color}>{value.toFixed(1)}%</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color.replace("text-", "bg-")}`} style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  );
}

function SequenceCard({ sequence }: { sequence: EmailSequence }) {
  const [expanded, setExpanded] = useState(false);
  const completionPct = sequence.enrolled > 0 ? Math.round((sequence.completed / sequence.enrolled) * 100) : 0;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0 mr-3">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              <span className={`text-[10px] font-medium border rounded-full px-2 py-0.5 ${statusColors[sequence.status]}`}>
                {sequence.status}
              </span>
              <span className="text-[10px] text-gray-600">{sequence.steps.length} steps</span>
            </div>
            <h3 className="font-semibold text-gray-100">{sequence.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{sequence.description}</p>
          </div>
          <div className="flex items-center gap-1">
            {sequence.status === "active" && (
              <button className="p-1.5 text-amber-400 hover:bg-amber-400/10 rounded-lg transition-colors" title="Pause">
                <Pause size={14} />
              </button>
            )}
            {sequence.status === "paused" && (
              <button className="p-1.5 text-emerald-400 hover:bg-emerald-400/10 rounded-lg transition-colors" title="Resume">
                <Play size={14} />
              </button>
            )}
            <button className="p-1.5 text-gray-500 hover:text-gray-300 rounded-lg transition-colors">
              <Archive size={14} />
            </button>
            <button className="p-1.5 text-gray-500 hover:text-gray-300 rounded-lg transition-colors">
              <MoreHorizontal size={14} />
            </button>
          </div>
        </div>

        {/* Enrollment */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span className="flex items-center gap-1"><Users size={11} /> Enrolled</span>
            <span>{sequence.completed} / {sequence.enrolled} completed</span>
          </div>
          <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-violet-600 rounded-full" style={{ width: `${completionPct}%` }} />
          </div>
        </div>

        {/* Rate bars */}
        {sequence.enrolled > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-4">
            <RateBar label="Open Rate" value={sequence.openRate} color="text-blue-400" />
            <RateBar label="Click Rate" value={sequence.clickRate} color="text-violet-400" />
            <RateBar label="Reply Rate" value={sequence.replyRate} color="text-emerald-400" />
          </div>
        )}

        {/* Steps toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          {expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
          {expanded ? "Hide" : "Show"} email steps ({sequence.steps.length})
        </button>
      </div>

      {/* Steps */}
      {expanded && (
        <div className="border-t border-gray-800 p-5 bg-gray-950/50">
          <div className="relative">
            {sequence.steps.map((step, i) => (
              <div key={step.id} className="flex gap-4 mb-4 last:mb-0">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full bg-violet-600/20 border border-violet-600/40 flex items-center justify-center text-xs font-bold text-violet-400 shrink-0">
                    {i + 1}
                  </div>
                  {i < sequence.steps.length - 1 && (
                    <div className="flex-1 w-px bg-gray-800 mt-1 mb-0" style={{ minHeight: "24px" }} />
                  )}
                </div>
                {/* Step content */}
                <div className="flex-1 pb-4 last:pb-0">
                  <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 hover:border-gray-700 transition-colors">
                    <div className="flex items-start justify-between mb-1">
                      <p className="text-sm font-medium text-gray-200">{step.subject}</p>
                      <div className="flex items-center gap-1 text-[10px] text-gray-600 shrink-0 ml-2">
                        <Clock size={9} />
                        {step.delayDays === 0 ? "Immediately" : `Day ${step.delayDays}`}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-1 mb-2">{step.body.split("\n")[2]?.trim() || "..."}</p>
                    {step.opens > 0 && (
                      <div className="flex items-center gap-3 text-[10px]">
                        <span className="flex items-center gap-1 text-blue-400"><Eye size={10} /> {step.opens} opens</span>
                        <span className="flex items-center gap-1 text-violet-400"><MousePointerClick size={10} /> {step.clicks} clicks</span>
                        <span className="flex items-center gap-1 text-emerald-400"><MessageSquare size={10} /> {step.replies} replies</span>
                      </div>
                    )}
                  </div>
                  {i < sequence.steps.length - 1 && (
                    <div className="flex items-center gap-1 text-[10px] text-gray-600 mt-1.5 ml-1">
                      <ArrowRight size={10} />
                      Wait {sequence.steps[i + 1].delayDays - step.delayDays} day{(sequence.steps[i + 1].delayDays - step.delayDays) !== 1 ? "s" : ""}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function EmailPage() {
  const totalEnrolled = emailSequences.reduce((a, s) => a + s.enrolled, 0);
  const activeSeqs = emailSequences.filter((s) => s.status === "active").length;
  const avgOpenRate = emailSequences.filter((s) => s.enrolled > 0).reduce((a, s) => a + s.openRate, 0) /
    emailSequences.filter((s) => s.enrolled > 0).length || 0;
  const avgClickRate = emailSequences.filter((s) => s.enrolled > 0).reduce((a, s) => a + s.clickRate, 0) /
    emailSequences.filter((s) => s.enrolled > 0).length || 0;

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Sequences", value: emailSequences.length, icon: Mail, suffix: "" },
          { label: "Active Sequences", value: activeSeqs, icon: Play, suffix: "" },
          { label: "Total Enrolled", value: totalEnrolled.toLocaleString(), icon: Users, suffix: "" },
          { label: "Avg Open Rate", value: `${avgOpenRate.toFixed(1)}%`, icon: Eye, suffix: "" },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-600/15 flex items-center justify-center text-violet-400">
              <Icon size={16} />
            </div>
            <div>
              <p className="text-xs text-gray-500">{label}</p>
              <p className="text-lg font-bold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Performance summary bar */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h3 className="font-semibold text-gray-200 mb-4">Overall Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RateBar label="Average Open Rate" value={avgOpenRate} color="text-blue-400" />
          <RateBar label="Average Click Rate" value={avgClickRate} color="text-violet-400" />
          <RateBar label="Industry Benchmark Open Rate" value={21.5} color="text-gray-500" />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-200">Email Sequences ({emailSequences.length})</h3>
        <button className="flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">
          <Plus size={14} />
          New Sequence
        </button>
      </div>

      {/* Sequences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {emailSequences.map((seq) => <SequenceCard key={seq.id} sequence={seq} />)}
      </div>
    </div>
  );
}
