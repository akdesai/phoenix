import { getAgentsByCategory, CATEGORY_COLORS } from '../../data/agents';
import AgentIcon from '../common/AgentIcon';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import { useState, type DragEvent } from 'react';
import { AgentMeta } from '../../types';

const agentsByCategory = getAgentsByCategory();

export default function AgentLibrary() {
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set(Object.keys(agentsByCategory)));
  const [search, setSearch] = useState('');

  const toggleCat = (cat: string) => {
    const next = new Set(expandedCats);
    if (next.has(cat)) next.delete(cat); else next.add(cat);
    setExpandedCats(next);
  };

  const onDragStart = (e: DragEvent, agent: AgentMeta) => {
    e.dataTransfer.setData('application/agentType', agent.type);
    e.dataTransfer.effectAllowed = 'move';
  };

  const matchesSearch = (agent: AgentMeta) =>
    !search || agent.name.toLowerCase().includes(search.toLowerCase()) || agent.category.toLowerCase().includes(search.toLowerCase());

  return (
    <div className="w-60 bg-white border-r border-slate-200 flex flex-col shrink-0">
      <div className="p-3 border-b border-slate-200">
        <h3 className="text-xs font-semibold text-slate-500 uppercase mb-2">Agent Library</h3>
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="w-full text-xs border border-slate-200 rounded-md pl-7 pr-2 py-1.5"
            placeholder="Search agents..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {Object.entries(agentsByCategory).map(([cat, agents]) => {
          const filtered = agents.filter(matchesSearch);
          if (filtered.length === 0) return null;
          return (
            <div key={cat} className="mb-1">
              <button
                onClick={() => toggleCat(cat)}
                className="w-full flex items-center gap-1.5 px-1.5 py-1 text-[11px] font-semibold text-slate-500 hover:bg-slate-50 rounded"
              >
                {expandedCats.has(cat) ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] }}
                />
                {cat}
              </button>
              {expandedCats.has(cat) && (
                <div className="ml-2 space-y-0.5">
                  {filtered.map(agent => (
                    <div
                      key={agent.type}
                      draggable
                      onDragStart={e => onDragStart(e, agent)}
                      className="flex items-center gap-1.5 px-2 py-1.5 rounded text-xs text-slate-700 hover:bg-slate-50 cursor-grab active:cursor-grabbing"
                    >
                      <AgentIcon icon={agent.icon} className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{agent.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
