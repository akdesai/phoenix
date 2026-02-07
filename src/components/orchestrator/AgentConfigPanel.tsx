import { getAgentMeta, CATEGORY_COLORS, CATEGORY_BG_COLORS } from '../../data/agents';
import { AgentNode } from '../../types';
import AgentIcon from '../common/AgentIcon';
import { NodeStatusBadge } from '../common/StatusBadge';
import { X } from 'lucide-react';

interface Props {
  agent: AgentNode;
  onClose: () => void;
}

export default function AgentConfigPanel({ agent, onClose }: Props) {
  const meta = getAgentMeta(agent.type);
  const color = CATEGORY_COLORS[meta.category];
  const bgColor = CATEGORY_BG_COLORS[meta.category];

  return (
    <div className="w-72 bg-white border-l border-slate-200 flex flex-col shrink-0">
      <div className="p-3 border-b border-slate-200 flex items-center justify-between">
        <h3 className="text-xs font-semibold text-slate-500 uppercase">Agent Configuration</h3>
        <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 rounded">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: bgColor, color }}
          >
            <AgentIcon icon={meta.icon} className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-sm text-slate-900">{agent.displayName}</p>
            <p className="text-xs text-slate-500">{meta.category}</p>
          </div>
        </div>

        <div>
          <NodeStatusBadge status={agent.status} />
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 mb-1">Description</p>
          <p className="text-sm text-slate-600">{meta.description}</p>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 mb-1">Required Inputs</p>
          <ul className="space-y-1">
            {meta.inputs.map((input, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                {input}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 mb-1">Outputs</p>
          <ul className="space-y-1">
            {meta.outputs.map((output, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: color }} />
                {output}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium text-slate-500 mb-1">Position</p>
          <p className="text-sm text-slate-400">x: {Math.round(agent.position.x)}, y: {Math.round(agent.position.y)}</p>
        </div>
      </div>
    </div>
  );
}
