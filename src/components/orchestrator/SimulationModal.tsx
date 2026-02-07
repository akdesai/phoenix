import { Program, ValidationError } from '../../types';
import { validateProgram, computeComplianceCoverage, computeComplianceRisk, getChannelCoverage, getAgentCountByCategory } from '../../utils/validation';
import { getAgentMeta, CATEGORY_COLORS } from '../../data/agents';
import AgentIcon from '../common/AgentIcon';
import { X, AlertTriangle, CheckCircle2, XCircle, ArrowRight, Download } from 'lucide-react';

interface Props {
  program: Program;
  onClose: () => void;
}

export default function SimulationModal({ program, onClose }: Props) {
  const errors = validateProgram(program.agents, program.connections);
  const compCoverage = computeComplianceCoverage(program.agents, program.connections);
  const compRisk = computeComplianceRisk(program.agents, program.connections);
  const channels = getChannelCoverage(program.agents);
  const catCounts = getAgentCountByCategory(program.agents);
  const isValid = errors.length === 0;

  // Build sequence preview
  const getSequence = () => {
    const inDegree = new Map<string, number>();
    program.agents.forEach(a => inDegree.set(a.id, 0));
    program.connections.forEach(c => {
      inDegree.set(c.targetAgentId, (inDegree.get(c.targetAgentId) || 0) + 1);
    });
    const queue = program.agents.filter(a => (inDegree.get(a.id) || 0) === 0);
    const sorted: typeof program.agents = [];
    const visited = new Set<string>();
    while (queue.length > 0) {
      const node = queue.shift()!;
      if (visited.has(node.id)) continue;
      visited.add(node.id);
      sorted.push(node);
      program.connections
        .filter(c => c.sourceAgentId === node.id)
        .forEach(c => {
          const target = program.agents.find(a => a.id === c.targetAgentId);
          if (target) {
            inDegree.set(target.id, (inDegree.get(target.id) || 1) - 1);
            if ((inDegree.get(target.id) || 0) <= 0) queue.push(target);
          }
        });
    }
    return sorted;
  };

  const sequence = getSequence();

  const handleExport = () => {
    const spec = {
      program: {
        id: program.id,
        name: program.name,
        businessLine: program.businessLine,
        objective: program.objective,
        status: program.status,
      },
      agents: program.agents.map(a => ({
        id: a.id,
        type: a.type,
        displayName: a.displayName,
        configuration: a.configuration,
      })),
      connections: program.connections,
      validation: {
        isValid,
        errors: errors.map(e => ({ agent: e.agentName, message: e.message, severity: e.severity })),
        complianceCoverage: compCoverage,
        complianceRisk: compRisk,
      },
    };
    const blob = new Blob([JSON.stringify(spec, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${program.name.replace(/\s+/g, '_')}_spec.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl w-full max-w-3xl max-h-[85vh] overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Program Simulation & Validation</h2>
            <p className="text-sm text-slate-500">{program.name}</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(85vh-130px)] p-6 space-y-6">
          {/* Validation Status */}
          <div className={`flex items-center gap-3 p-4 rounded-lg ${isValid ? 'bg-emerald-50' : 'bg-red-50'}`}>
            {isValid ? (
              <>
                <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                <div>
                  <p className="font-medium text-emerald-800">All dependency rules pass</p>
                  <p className="text-sm text-emerald-600">The program is ready for execution.</p>
                </div>
              </>
            ) : (
              <>
                <XCircle className="w-6 h-6 text-red-600" />
                <div>
                  <p className="font-medium text-red-800">{errors.length} rule violation{errors.length > 1 ? 's' : ''} found</p>
                  <p className="text-sm text-red-600">Please address the issues below before execution.</p>
                </div>
              </>
            )}
          </div>

          {/* Errors List */}
          {errors.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Validation Errors</h3>
              <div className="space-y-2">
                {errors.map((err, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                    <AlertTriangle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-800">{err.agentName}</p>
                      <p className="text-sm text-red-600">{err.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500 mb-1">Compliance Coverage</p>
              <p className="text-xl font-semibold text-slate-900">{compCoverage}%</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500 mb-1">Compliance Risk</p>
              <p className={`text-xl font-semibold ${compRisk === 'Low' ? 'text-emerald-600' : compRisk === 'Medium' ? 'text-amber-600' : 'text-red-600'}`}>
                {compRisk}
              </p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500 mb-1">Channel Coverage</p>
              <p className="text-xl font-semibold text-slate-900">
                {Object.values(channels).filter(Boolean).length}/{Object.keys(channels).length}
              </p>
            </div>
          </div>

          {/* Agent Sequence Preview */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Execution Sequence</h3>
            <div className="flex flex-wrap items-center gap-2">
              {sequence.map((agent, i) => {
                const meta = getAgentMeta(agent.type);
                const hasError = errors.some(e => e.agentId === agent.id);
                return (
                  <div key={agent.id} className="flex items-center gap-2">
                    <div
                      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border ${
                        hasError ? 'border-red-300 bg-red-50 text-red-700' : 'border-slate-200 bg-white text-slate-700'
                      }`}
                    >
                      <div
                        className="w-5 h-5 rounded flex items-center justify-center"
                        style={{
                          backgroundColor: CATEGORY_COLORS[meta.category],
                          color: 'white',
                        }}
                      >
                        <AgentIcon icon={meta.icon} className="w-3 h-3" />
                      </div>
                      {agent.displayName}
                    </div>
                    {i < sequence.length - 1 && <ArrowRight className="w-4 h-4 text-slate-300" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Agents by Category */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Agents by Category</h3>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(catCounts).map(([cat, count]) => (
                <div key={cat} className="flex items-center gap-2 text-sm">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ backgroundColor: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] }}
                  />
                  <span className="text-slate-600">{cat}:</span>
                  <span className="font-medium text-slate-900">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-200">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">
            Close
          </button>
          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <Download className="w-4 h-4" />
            Export Spec (JSON)
          </button>
        </div>
      </div>
    </div>
  );
}
