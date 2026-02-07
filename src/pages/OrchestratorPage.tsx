import { useCallback, useMemo, useState, type DragEvent } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Connection as RFConnection,
  type Node,
  type Edge,
  BackgroundVariant,
  type NodeTypes,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { getAgentMeta, CATEGORY_COLORS } from '../data/agents';
import { AgentType, BusinessLine, AgentNode as AgentNodeType } from '../types';
import { v4 as uuid } from 'uuid';
import AgentNodeComponent, { type AgentNodeData } from '../components/orchestrator/AgentNode';
import AgentLibrary from '../components/orchestrator/AgentLibrary';
import AgentConfigPanel from '../components/orchestrator/AgentConfigPanel';
import ProgramInsights from '../components/orchestrator/ProgramInsights';
import SimulationModal from '../components/orchestrator/SimulationModal';
import { validateProgram } from '../utils/validation';
import { Save, Copy, Play, Download, Workflow } from 'lucide-react';

const nodeTypes: NodeTypes = { agentNode: AgentNodeComponent };

const BUSINESS_LINES: BusinessLine[] = ['Retail Banking', 'Small Business', 'Wealth Management', 'Corporate & IB'];

export default function OrchestratorPage() {
  const {
    programs, selectedProgramId, selectProgram,
    updateProgram, duplicateProgram,
    addAgent, removeAgent, addConnection, removeConnection, updateAgentPosition,
  } = useStore();
  const navigate = useNavigate();
  const program = programs.find(p => p.id === selectedProgramId);

  const [showSimulation, setShowSimulation] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  // Convert program data to React Flow format
  const initialNodes: Node[] = useMemo(() => {
    if (!program) return [];
    const errors = validateProgram(program.agents, program.connections);
    const errorAgentIds = new Set(errors.map(e => e.agentId));
    return program.agents.map(agent => {
      const meta = getAgentMeta(agent.type);
      let status = agent.status;
      if (errorAgentIds.has(agent.id) && status !== 'error') status = 'warning';
      return {
        id: agent.id,
        type: 'agentNode',
        position: agent.position,
        data: {
          agentType: agent.type,
          displayName: agent.displayName,
          status,
          selected: agent.id === selectedNodeId,
        } satisfies AgentNodeData,
      };
    });
  }, [program, selectedNodeId]);

  const initialEdges: Edge[] = useMemo(() => {
    if (!program) return [];
    return program.connections.map(conn => ({
      id: conn.id,
      source: conn.sourceAgentId,
      target: conn.targetAgentId,
      label: conn.label || undefined,
      animated: true,
      style: { stroke: '#94a3b8', strokeWidth: 2 },
      labelStyle: { fill: '#64748b', fontSize: 11, fontWeight: 500 },
      labelBgStyle: { fill: '#f8fafc', stroke: '#e2e8f0' },
      labelBgPadding: [6, 3] as [number, number],
    }));
  }, [program]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync nodes/edges when program changes
  useMemo(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges]);

  const onConnect = useCallback(
    (connection: RFConnection) => {
      if (!program) return;
      const connId = uuid();
      setEdges(eds => addEdge({ ...connection, id: connId, animated: true, style: { stroke: '#94a3b8', strokeWidth: 2 } }, eds));
      addConnection(program.id, {
        id: connId,
        sourceAgentId: connection.source,
        targetAgentId: connection.target,
      });
    },
    [program],
  );

  const onNodeDragStop = useCallback(
    (_: unknown, node: Node) => {
      if (!program) return;
      updateAgentPosition(program.id, node.id, node.position);
    },
    [program],
  );

  const onNodeClick = useCallback((_: unknown, node: Node) => {
    setSelectedNodeId(node.id);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

  const onDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      if (!program) return;
      const agentType = e.dataTransfer.getData('application/agentType') as AgentType;
      if (!agentType) return;

      const meta = getAgentMeta(agentType);
      const reactFlowBounds = (e.target as HTMLElement).closest('.react-flow')?.getBoundingClientRect();
      if (!reactFlowBounds) return;

      const position = {
        x: e.clientX - reactFlowBounds.left - 90,
        y: e.clientY - reactFlowBounds.top - 30,
      };

      const newAgent: AgentNodeType = {
        id: uuid(),
        type: agentType,
        displayName: meta.name,
        position,
        configuration: {},
        status: 'not-configured',
      };

      addAgent(program.id, newAgent);
    },
    [program],
  );

  const onNodesDelete = useCallback(
    (deletedNodes: Node[]) => {
      if (!program) return;
      deletedNodes.forEach(n => removeAgent(program.id, n.id));
    },
    [program],
  );

  const onEdgesDelete = useCallback(
    (deletedEdges: Edge[]) => {
      if (!program) return;
      deletedEdges.forEach(e => removeConnection(program.id, e.id));
    },
    [program],
  );

  const handleExportSpec = () => {
    if (!program) return;
    const spec = JSON.stringify({
      program: { id: program.id, name: program.name, businessLine: program.businessLine, objective: program.objective },
      agents: program.agents,
      connections: program.connections,
    }, null, 2);
    const blob = new Blob([spec], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${program.name.replace(/\s+/g, '_')}_spec.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const selectedAgent = program?.agents.find(a => a.id === selectedNodeId);

  if (!program) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        <div className="text-center">
          <Workflow className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p className="text-lg">Select a program to open the Orchestration Studio</p>
          <button onClick={() => navigate('/programs')} className="mt-3 text-primary-600 text-sm hover:underline">View all programs</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center gap-3">
          <input
            className="text-sm font-medium border border-transparent hover:border-slate-200 rounded px-2 py-1 focus:outline-none focus:border-primary-500 text-slate-900"
            value={program.name}
            onChange={e => updateProgram(program.id, { name: e.target.value })}
          />
          <select
            className="text-xs border border-slate-200 rounded px-2 py-1 bg-white text-slate-600"
            value={program.businessLine}
            onChange={e => updateProgram(program.id, { businessLine: e.target.value as BusinessLine })}
          >
            {BUSINESS_LINES.map(bl => <option key={bl} value={bl}>{bl}</option>)}
          </select>
          <input
            className="text-xs border border-slate-200 rounded px-2 py-1 bg-white text-slate-600 w-64"
            placeholder="Campaign objective..."
            value={program.objective}
            onChange={e => updateProgram(program.id, { objective: e.target.value })}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => updateProgram(program.id, { updatedAt: new Date().toISOString() })}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md"
          >
            <Save className="w-3.5 h-3.5" /> Save
          </button>
          <button
            onClick={() => { const id = duplicateProgram(program.id); selectProgram(id); }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md"
          >
            <Copy className="w-3.5 h-3.5" /> Duplicate
          </button>
          <button
            onClick={() => setShowSimulation(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-primary-600 text-white rounded-md hover:bg-primary-700"
          >
            <Play className="w-3.5 h-3.5" /> Simulate
          </button>
          <button
            onClick={handleExportSpec}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-md"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex flex-1 overflow-hidden">
        <AgentLibrary />

        <div className="flex-1 relative" onDragOver={onDragOver} onDrop={onDrop}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeDragStop={onNodeDragStop}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onNodesDelete={onNodesDelete}
            onEdgesDelete={onEdgesDelete}
            nodeTypes={nodeTypes}
            fitView
            snapToGrid
            snapGrid={[20, 20]}
            deleteKeyCode="Delete"
            className="bg-slate-50"
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#cbd5e1" />
            <Controls className="!bg-white !border-slate-200 !shadow-sm" />
            <MiniMap
              className="!bg-white !border-slate-200"
              nodeColor={(n) => {
                const data = n.data as AgentNodeData;
                const meta = getAgentMeta(data.agentType);
                return CATEGORY_COLORS[meta.category];
              }}
            />
          </ReactFlow>
        </div>

        {selectedAgent && (
          <AgentConfigPanel
            agent={selectedAgent}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </div>

      {/* Bottom Insights Panel */}
      <ProgramInsights program={program} />

      {/* Simulation Modal */}
      {showSimulation && (
        <SimulationModal program={program} onClose={() => setShowSimulation(false)} />
      )}
    </div>
  );
}
