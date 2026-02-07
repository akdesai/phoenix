import { useStore } from '../store/useStore';
import { validateProgram, computeComplianceCoverage, computeComplianceRisk, getChannelCoverage, getAgentCountByCategory } from '../utils/validation';
import { MOCK_METRICS, MOCK_INSIGHTS } from '../data/mockData';
import { getAgentMeta, CATEGORY_COLORS } from '../data/agents';
import AgentIcon from '../components/common/AgentIcon';
import { useNavigate } from 'react-router-dom';
import {
  Activity, ShieldCheck, Radio, Clock, AlertTriangle,
  TrendingUp, ArrowUpRight, ExternalLink, CheckCircle2, XCircle,
} from 'lucide-react';

export default function DashboardPage() {
  const { programs, selectedProgramId } = useStore();
  const navigate = useNavigate();
  const program = programs.find(p => p.id === selectedProgramId);

  if (!program) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        <div className="text-center">
          <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-lg">Select a program to view the dashboard</p>
          <button onClick={() => navigate('/programs')} className="mt-3 text-primary-600 text-sm hover:underline">View all programs</button>
        </div>
      </div>
    );
  }

  const errors = validateProgram(program.agents, program.connections);
  const compCoverage = computeComplianceCoverage(program.agents, program.connections);
  const compRisk = computeComplianceRisk(program.agents, program.connections);
  const channels = getChannelCoverage(program.agents);
  const catCounts = getAgentCountByCategory(program.agents);
  const activeChannels = Object.values(channels).filter(Boolean).length;
  const workflowHealth = program.agents.length > 0 ? Math.round(((program.agents.length - errors.length) / program.agents.length) * 100) : 0;

  const riskColor = compRisk === 'Low' ? 'text-emerald-600 bg-emerald-50' : compRisk === 'Medium' ? 'text-amber-600 bg-amber-50' : 'text-red-600 bg-red-50';

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">{program.name}</h1>
          <p className="text-sm text-slate-500 mt-0.5">{program.businessLine} &middot; {program.status}</p>
        </div>
        <button
          onClick={() => navigate('/orchestrator')}
          className="flex items-center gap-1.5 px-3 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
        >
          Open in Orchestration Studio <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard icon={<Activity className="w-5 h-5 text-primary-600" />} label="Active Agents" value={String(program.agents.length)} />
        <KPICard icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />} label="Workflow Health" value={`${workflowHealth}%`} />
        <KPICard icon={<ShieldCheck className="w-5 h-5 text-emerald-600" />} label="Compliance Coverage" value={`${compCoverage}%`} />
        <KPICard icon={<Radio className="w-5 h-5 text-amber-600" />} label="Channels Active" value={`${activeChannels}/4`} />
        <KPICard icon={<Clock className="w-5 h-5 text-blue-600" />} label="Est. Deploy Time" value={program.agents.length > 5 ? '3-5 days' : '1-2 days'} />
        <KPICard icon={<AlertTriangle className="w-5 h-5 text-red-500" />} label="Rule Violations" value={String(errors.length)} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Program Structure */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Program Structure Overview</h2>
          {Object.keys(catCounts).length > 0 ? (
            <div className="space-y-2">
              {Object.entries(catCounts).map(([cat, count]) => (
                <div key={cat} className="flex items-center gap-3">
                  <div className="w-24 text-xs text-slate-600 truncate">{cat}</div>
                  <div className="flex-1 bg-slate-100 rounded-full h-5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(count / program.agents.length) * 100}%`,
                        backgroundColor: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] || '#94a3b8',
                      }}
                    />
                  </div>
                  <div className="text-sm font-medium text-slate-700 w-6 text-right">{count}</div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-400">No agents in this program yet.</p>
          )}
          {errors.length > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-xs font-medium text-slate-500 mb-2">Rule Violations ({errors.length})</p>
              <div className="space-y-1.5 max-h-32 overflow-y-auto">
                {errors.map((err, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs">
                    <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                    <span className="text-slate-600">{err.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Compliance & Risk */}
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-4">Compliance & Risk</h2>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-sm text-slate-600">Risk Level:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${riskColor}`}>{compRisk}</span>
          </div>

          <div className="mb-4">
            <p className="text-xs font-medium text-slate-500 mb-2">Channel Compliance Status</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(channels).map(([ch, active]) => (
                <div key={ch} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-50 text-slate-400'}`}>
                  {active ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {ch}
                </div>
              ))}
            </div>
          </div>

          {errors.length > 0 && (
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">Top Issues</p>
              {errors.slice(0, 3).map((err, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <span className="truncate max-w-xs">{err.message}</span>
                  </div>
                  <button
                    onClick={() => navigate('/orchestrator')}
                    className="text-xs text-primary-600 hover:underline whitespace-nowrap"
                  >
                    View in Studio
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Outcome & Optimization Insights */}
      <div className="bg-white rounded-xl border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-4">Agentic Impact & Optimization</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mini chart */}
          <div className="lg:col-span-1">
            <p className="text-xs font-medium text-slate-500 mb-3">Performance Trend (Conversions)</p>
            <div className="flex items-end gap-1 h-32">
              {MOCK_METRICS.map((m, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-primary-500 rounded-t-sm transition-all hover:bg-primary-600"
                    style={{ height: `${(m.conversions / 2000) * 100}%` }}
                    title={`${m.conversions} conversions`}
                  />
                  <span className="text-[10px] text-slate-400">{m.date.slice(5)}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600">
              <TrendingUp className="w-3.5 h-3.5" />
              +53.6% conversion growth
            </div>
          </div>

          {/* Insight cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3">
            {MOCK_INSIGHTS.map(insight => {
              const meta = getAgentMeta(insight.agentType);
              return (
                <div key={insight.id} className="border border-slate-100 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <AgentIcon icon={meta.icon} className="w-4 h-4 text-slate-500" />
                    <span className="text-xs font-medium text-slate-500">{meta.name}</span>
                  </div>
                  <p className="text-sm text-slate-700">{insight.message}</p>
                  {insight.change && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600 font-medium">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      {insight.change} {insight.metric}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function KPICard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-2 mb-2">{icon}<span className="text-xs text-slate-500">{label}</span></div>
      <p className="text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
