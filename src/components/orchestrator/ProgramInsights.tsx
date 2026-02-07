import { Program } from '../../types';
import { validateProgram, computeComplianceCoverage, computeComplianceRisk, getChannelCoverage, getAgentCountByCategory } from '../../utils/validation';
import { CATEGORY_COLORS } from '../../data/agents';
import { ChevronUp, ChevronDown, ShieldCheck, Radio, AlertTriangle, Clock } from 'lucide-react';
import { useState } from 'react';

interface Props {
  program: Program;
}

export default function ProgramInsights({ program }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const errors = validateProgram(program.agents, program.connections);
  const compCoverage = computeComplianceCoverage(program.agents, program.connections);
  const compRisk = computeComplianceRisk(program.agents, program.connections);
  const channels = getChannelCoverage(program.agents);
  const catCounts = getAgentCountByCategory(program.agents);

  const riskColor = compRisk === 'Low' ? 'text-emerald-600' : compRisk === 'Medium' ? 'text-amber-600' : 'text-red-600';
  const activeChannels = Object.entries(channels).filter(([, v]) => v).map(([k]) => k);

  return (
    <div className="bg-white border-t border-slate-200 shrink-0">
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between px-4 py-2 hover:bg-slate-50 transition-colors"
      >
        <span className="text-xs font-semibold text-slate-500 uppercase">Program Insights</span>
        {collapsed ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
      </button>
      {!collapsed && (
        <div className="px-4 pb-3 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
              <Clock className="w-3.5 h-3.5" />
              Est. Time to Deploy
            </div>
            <p className="font-medium text-slate-900">{program.agents.length > 5 ? '3-5 days' : program.agents.length > 0 ? '1-2 days' : 'N/A'}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Compliance Risk
            </div>
            <p className={`font-medium ${riskColor}`}>{compRisk} ({compCoverage}% coverage)</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
              <Radio className="w-3.5 h-3.5" />
              Channel Coverage
            </div>
            <p className="font-medium text-slate-900">{activeChannels.length > 0 ? activeChannels.join(', ') : 'None'}</p>
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Agents by Category
            </div>
            <div className="flex gap-1 flex-wrap">
              {Object.entries(catCounts).map(([cat, count]) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium"
                  style={{ backgroundColor: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] + '20', color: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] }}
                >
                  {count}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
