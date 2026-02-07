import { memo } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { getAgentMeta, CATEGORY_COLORS, CATEGORY_BG_COLORS } from '../../data/agents';
import { NodeStatus, AgentType } from '../../types';
import AgentIcon from '../common/AgentIcon';
import { NodeStatusBadge } from '../common/StatusBadge';

export interface AgentNodeData {
  agentType: AgentType;
  displayName: string;
  status: NodeStatus;
  selected?: boolean;
  [key: string]: unknown;
}

function AgentNodeComponent({ data }: NodeProps) {
  const nodeData = data as unknown as AgentNodeData;
  const meta = getAgentMeta(nodeData.agentType);
  const color = CATEGORY_COLORS[meta.category];
  const bgColor = CATEGORY_BG_COLORS[meta.category];

  return (
    <div
      className="bg-white rounded-xl border-2 shadow-sm min-w-[180px] max-w-[220px] transition-shadow hover:shadow-md"
      style={{ borderColor: nodeData.selected ? color : '#e2e8f0' }}
    >
      <Handle type="target" position={Position.Left} className="!w-3 !h-3 !bg-slate-400 !border-2 !border-white" />
      <div className="px-3 py-2.5">
        <div className="flex items-center gap-2 mb-1.5">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
            style={{ backgroundColor: bgColor, color }}
          >
            <AgentIcon icon={meta.icon} className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium text-slate-900 leading-tight">{nodeData.displayName}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-slate-400 truncate">{meta.category}</span>
          <NodeStatusBadge status={nodeData.status} />
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="!w-3 !h-3 !bg-slate-400 !border-2 !border-white" />
    </div>
  );
}

export default memo(AgentNodeComponent);
