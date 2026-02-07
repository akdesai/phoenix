import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import DashboardPage from './pages/DashboardPage';
import ProgramsPage from './pages/ProgramsPage';
import AgentsPage from './pages/AgentsPage';
import OrchestratorPage from './pages/OrchestratorPage';

export default function App() {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Header />
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/orchestrator" element={<OrchestratorPage />} />
        </Routes>
      </main>
    </div>
  );
}
