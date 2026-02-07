import { NodeStatus, ProgramStatus } from '../../types';

const nodeStatusStyles: Record<NodeStatus, string> = {
  'not-configured': 'bg-slate-100 text-slate-600',
  valid: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  error: 'bg-red-100 text-red-700',
};

const programStatusStyles: Record<ProgramStatus, string> = {
  Draft: 'bg-slate-100 text-slate-600',
  Simulated: 'bg-blue-100 text-blue-700',
  Live: 'bg-emerald-100 text-emerald-700',
};

export function NodeStatusBadge({ status }: { status: NodeStatus }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${nodeStatusStyles[status]}`}>
      {status === 'not-configured' ? 'Not Configured' : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export function ProgramStatusBadge({ status }: { status: ProgramStatus }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${programStatusStyles[status]}`}>
      {status}
    </span>
  );
}
