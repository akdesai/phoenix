import { NavLink } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { LayoutDashboard, Bot, Workflow, List } from 'lucide-react';

export default function Header() {
  const { demoMode, setDemoMode, programs, selectedProgramId, selectProgram } = useStore();

  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/programs', label: 'Programs', icon: List },
    { to: '/agents', label: 'Marketing Agents', icon: Bot },
    { to: '/orchestrator', label: 'Agent Orchestrator', icon: Workflow },
  ];

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-0 flex items-center justify-between h-14 shrink-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
            <Workflow className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-slate-900 text-sm whitespace-nowrap">Agentic Marketing Copilot</span>
        </div>
        <nav className="flex items-center gap-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <select
          className="text-sm border border-slate-200 rounded-md px-2 py-1.5 bg-white text-slate-700"
          value={selectedProgramId || ''}
          onChange={e => selectProgram(e.target.value || null)}
        >
          <option value="">Select Program...</option>
          {programs.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
          <div
            className={`relative w-9 h-5 rounded-full transition-colors ${demoMode ? 'bg-primary-600' : 'bg-slate-300'}`}
            onClick={() => setDemoMode(!demoMode)}
          >
            <div
              className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                demoMode ? 'translate-x-4' : 'translate-x-0.5'
              }`}
            />
          </div>
          Demo
        </label>
      </div>
    </header>
  );
}
