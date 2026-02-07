import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ProgramStatusBadge } from '../components/common/StatusBadge';
import { Plus, Trash2, Copy, Pencil } from 'lucide-react';
import { BusinessLine, ProgramStatus } from '../types';

const BUSINESS_LINES: BusinessLine[] = ['Retail Banking', 'Small Business', 'Wealth Management', 'Corporate & IB'];
const STATUSES: ProgramStatus[] = ['Draft', 'Simulated', 'Live'];

export default function ProgramsPage() {
  const { programs, createProgram, deleteProgram, duplicateProgram, selectProgram } = useStore();
  const navigate = useNavigate();
  const [filterBL, setFilterBL] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBL, setNewBL] = useState<BusinessLine>('Retail Banking');
  const [newObj, setNewObj] = useState('');

  const filtered = programs.filter(p => {
    if (filterBL && p.businessLine !== filterBL) return false;
    if (filterStatus && p.status !== filterStatus) return false;
    return true;
  });

  const handleCreate = () => {
    if (!newName.trim()) return;
    const id = createProgram(newName, newBL, newObj);
    selectProgram(id);
    setShowCreate(false);
    setNewName('');
    setNewObj('');
    navigate('/orchestrator');
  };

  const openProgram = (id: string) => {
    selectProgram(id);
    navigate('/orchestrator');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Agent Programs</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create New Program
        </button>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <select
          className="text-sm border border-slate-200 rounded-md px-3 py-2 bg-white"
          value={filterBL}
          onChange={e => setFilterBL(e.target.value)}
        >
          <option value="">All Business Lines</option>
          {BUSINESS_LINES.map(bl => <option key={bl} value={bl}>{bl}</option>)}
        </select>
        <select
          className="text-sm border border-slate-200 rounded-md px-3 py-2 bg-white"
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="">All Statuses</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left px-4 py-3 font-medium text-slate-600">Program Name</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Business Line</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Objective</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Status</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Last Modified</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer" onClick={() => openProgram(p.id)}>
                <td className="px-4 py-3 font-medium text-slate-900">{p.name}</td>
                <td className="px-4 py-3 text-slate-600">{p.businessLine}</td>
                <td className="px-4 py-3 text-slate-600 max-w-xs truncate">{p.objective}</td>
                <td className="px-4 py-3"><ProgramStatusBadge status={p.status} /></td>
                <td className="px-4 py-3 text-slate-500">{new Date(p.updatedAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                    <button onClick={() => openProgram(p.id)} className="p-1.5 text-slate-400 hover:text-primary-600 rounded" title="Edit">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => duplicateProgram(p.id)} className="p-1.5 text-slate-400 hover:text-primary-600 rounded" title="Duplicate">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button onClick={() => deleteProgram(p.id)} className="p-1.5 text-slate-400 hover:text-red-600 rounded" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No programs found</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showCreate && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={() => setShowCreate(false)}>
          <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-xl" onClick={e => e.stopPropagation()}>
            <h2 className="text-lg font-semibold mb-4">Create New Program</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Program Name</label>
                <input
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="e.g., Wealth Client Onboarding Q2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Business Line</label>
                <select className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm" value={newBL} onChange={e => setNewBL(e.target.value as BusinessLine)}>
                  {BUSINESS_LINES.map(bl => <option key={bl} value={bl}>{bl}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Primary Objective</label>
                <textarea
                  className="w-full border border-slate-200 rounded-md px-3 py-2 text-sm"
                  rows={2}
                  value={newObj}
                  onChange={e => setNewObj(e.target.value)}
                  placeholder="Describe the campaign objective..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <button onClick={() => setShowCreate(false)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
              <button onClick={handleCreate} className="px-4 py-2 text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700">Create & Open</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
