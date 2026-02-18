"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Users,
  Mail,
  Phone,
  Building2,
  Tag,
  ChevronUp,
  ChevronDown,
  MoreHorizontal,
} from "lucide-react";
import { contacts } from "@/lib/data";
import { ContactStage } from "@/types";

const stagePipeline: ContactStage[] = ["lead", "prospect", "opportunity", "customer", "churned"];

const stageColors: Record<ContactStage, string> = {
  lead: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  prospect: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  opportunity: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  customer: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  churned: "text-red-400 bg-red-400/10 border-red-400/20",
};

const stageBarColors: Record<ContactStage, string> = {
  lead: "bg-blue-500",
  prospect: "bg-amber-500",
  opportunity: "bg-violet-500",
  customer: "bg-emerald-500",
  churned: "bg-red-500",
};

type SortField = "name" | "score" | "lastActivity" | "stage";
type SortDir = "asc" | "desc";

export default function ContactsPage() {
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<ContactStage | "all">("all");
  const [sortField, setSortField] = useState<SortField>("score");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [view, setView] = useState<"table" | "kanban">("table");

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const filtered = contacts
    .filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.company.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase());
      const matchStage = stageFilter === "all" || c.stage === stageFilter;
      return matchSearch && matchStage;
    })
    .sort((a, b) => {
      let cmp = 0;
      if (sortField === "name") cmp = a.name.localeCompare(b.name);
      else if (sortField === "score") cmp = a.score - b.score;
      else if (sortField === "lastActivity") cmp = a.lastActivity.localeCompare(b.lastActivity);
      else if (sortField === "stage") cmp = stagePipeline.indexOf(a.stage) - stagePipeline.indexOf(b.stage);
      return sortDir === "asc" ? cmp : -cmp;
    });

  const stageCounts = stagePipeline.reduce((acc, s) => {
    acc[s] = contacts.filter((c) => c.stage === s).length;
    return acc;
  }, {} as Record<ContactStage, number>);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDir === "asc" ? <ChevronUp size={12} /> : <ChevronDown size={12} />;
  };

  return (
    <div className="space-y-6">
      {/* Pipeline overview */}
      <div className="grid grid-cols-5 gap-3">
        {stagePipeline.map((stage) => (
          <button
            key={stage}
            onClick={() => setStageFilter(stageFilter === stage ? "all" : stage)}
            className={`bg-gray-900 border rounded-xl p-4 text-left transition-all hover:border-gray-700 ${
              stageFilter === stage ? "border-violet-600 ring-1 ring-violet-600" : "border-gray-800"
            }`}
          >
            <p className="text-2xl font-bold text-white">{stageCounts[stage]}</p>
            <div className={`flex items-center gap-1.5 mt-1`}>
              <div className={`w-2 h-2 rounded-full ${stageBarColors[stage]}`} />
              <p className="text-xs capitalize text-gray-400">{stage}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-lg px-3 py-2 flex-1 max-w-xs">
          <Search size={14} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-gray-300 placeholder-gray-600 outline-none w-full"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-500" />
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as ContactStage | "all")}
            className="bg-gray-900 border border-gray-800 text-gray-300 text-sm rounded-lg px-3 py-2 outline-none cursor-pointer"
          >
            <option value="all">All Stages</option>
            {stagePipeline.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          {(["table", "kanban"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors capitalize ${
                view === v ? "bg-violet-600 text-white" : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
              }`}
            >
              {v}
            </button>
          ))}
          <button className="ml-2 flex items-center gap-1.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-1.5 rounded-lg transition-colors">
            <Plus size={14} />
            Add Contact
          </button>
        </div>
      </div>

      <div className="text-xs text-gray-500">{filtered.length} contacts</div>

      {/* Table View */}
      {view === "table" && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-gray-800">
              <tr className="text-xs text-gray-500">
                <th className="text-left px-5 py-3">
                  <button onClick={() => handleSort("name")} className="flex items-center gap-1 hover:text-gray-300">
                    Name <SortIcon field="name" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Company</th>
                <th className="text-left px-4 py-3 hidden lg:table-cell">Contact</th>
                <th className="text-left px-4 py-3">
                  <button onClick={() => handleSort("stage")} className="flex items-center gap-1 hover:text-gray-300">
                    Stage <SortIcon field="stage" />
                  </button>
                </th>
                <th className="text-right px-4 py-3">
                  <button onClick={() => handleSort("score")} className="flex items-center gap-1 ml-auto hover:text-gray-300">
                    Score <SortIcon field="score" />
                  </button>
                </th>
                <th className="text-left px-4 py-3 hidden xl:table-cell">Tags</th>
                <th className="text-right px-4 py-3 hidden md:table-cell">
                  <button onClick={() => handleSort("lastActivity")} className="flex items-center gap-1 ml-auto hover:text-gray-300">
                    Last Active <SortIcon field="lastActivity" />
                  </button>
                </th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-[11px] font-bold text-white shrink-0">
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{c.name}</p>
                        <p className="text-xs text-gray-500">{c.title}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Building2 size={12} className="text-gray-600" />
                      {c.company}
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                        <Mail size={11} /> {c.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-500 text-xs">
                        <Phone size={11} /> {c.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-medium border rounded-full px-2 py-0.5 capitalize ${stageColors[c.stage]}`}>
                      {c.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex flex-col items-end gap-1">
                      <span className={`font-bold text-sm ${c.score >= 80 ? "text-emerald-400" : c.score >= 50 ? "text-amber-400" : "text-red-400"}`}>
                        {c.score}
                      </span>
                      <div className="w-16 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${c.score >= 80 ? "bg-emerald-500" : c.score >= 50 ? "bg-amber-500" : "bg-red-500"}`}
                          style={{ width: `${c.score}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden xl:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {c.tags.map((t) => (
                        <span key={t} className="flex items-center gap-0.5 text-[10px] bg-gray-800 text-gray-400 rounded-full px-2 py-0.5">
                          <Tag size={9} /> {t}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-gray-500 hidden md:table-cell">{c.lastActivity}</td>
                  <td className="px-4 py-3">
                    <button className="text-gray-500 hover:text-gray-300 p-1 rounded transition-colors">
                      <MoreHorizontal size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Users size={28} className="mx-auto mb-2 text-gray-700" />
              <p>No contacts found</p>
            </div>
          )}
        </div>
      )}

      {/* Kanban View */}
      {view === "kanban" && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stagePipeline.map((stage) => {
            const stageContacts = filtered.filter((c) => c.stage === stage);
            return (
              <div key={stage} className="min-w-[260px] flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${stageBarColors[stage]}`} />
                  <span className="text-sm font-medium text-gray-300 capitalize">{stage}</span>
                  <span className="text-xs text-gray-600 bg-gray-800 rounded-full px-2 py-0.5 ml-auto">{stageContacts.length}</span>
                </div>
                <div className="space-y-2">
                  {stageContacts.map((c) => (
                    <div key={c.id} className="bg-gray-900 border border-gray-800 rounded-lg p-3 hover:border-gray-700 cursor-pointer transition-colors">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                          {c.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-200 truncate">{c.name}</p>
                          <p className="text-[11px] text-gray-500 truncate">{c.company}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">{c.source}</span>
                        <span className={`text-xs font-bold ${c.score >= 80 ? "text-emerald-400" : c.score >= 50 ? "text-amber-400" : "text-red-400"}`}>
                          {c.score}
                        </span>
                      </div>
                    </div>
                  ))}
                  {stageContacts.length === 0 && (
                    <div className="border-2 border-dashed border-gray-800 rounded-lg p-4 text-center text-xs text-gray-600">
                      No contacts
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
