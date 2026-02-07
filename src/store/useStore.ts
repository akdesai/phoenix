import { create } from 'zustand';
import { Program, AgentNode, Connection, AgentConversation, BusinessLine, ProgramStatus } from '../types';
import { SAMPLE_PROGRAMS } from '../data/mockData';
import { v4 as uuid } from 'uuid';

interface AppState {
  programs: Program[];
  selectedProgramId: string | null;
  demoMode: boolean;
  conversations: AgentConversation[];

  // Actions
  setDemoMode: (on: boolean) => void;
  selectProgram: (id: string | null) => void;
  createProgram: (name: string, businessLine: BusinessLine, objective: string) => string;
  updateProgram: (id: string, updates: Partial<Program>) => void;
  deleteProgram: (id: string) => void;
  duplicateProgram: (id: string) => string;

  // Canvas operations
  addAgent: (programId: string, agent: AgentNode) => void;
  updateAgent: (programId: string, agentId: string, updates: Partial<AgentNode>) => void;
  removeAgent: (programId: string, agentId: string) => void;
  addConnection: (programId: string, connection: Connection) => void;
  removeConnection: (programId: string, connectionId: string) => void;
  updateAgentPosition: (programId: string, agentId: string, position: { x: number; y: number }) => void;

  // Conversations
  addConversation: (conv: AgentConversation) => void;
  addMessageToConversation: (convId: string, message: AgentConversation['messages'][0]) => void;
}

export const useStore = create<AppState>((set, get) => ({
  programs: [...SAMPLE_PROGRAMS],
  selectedProgramId: SAMPLE_PROGRAMS[0]?.id || null,
  demoMode: true,
  conversations: [],

  setDemoMode: (on) => set({ demoMode: on }),

  selectProgram: (id) => set({ selectedProgramId: id }),

  createProgram: (name, businessLine, objective) => {
    const id = uuid();
    const now = new Date().toISOString();
    const program: Program = {
      id,
      name,
      businessLine,
      objective,
      status: 'Draft',
      createdAt: now,
      updatedAt: now,
      agents: [],
      connections: [],
    };
    set(state => ({ programs: [...state.programs, program], selectedProgramId: id }));
    return id;
  },

  updateProgram: (id, updates) => set(state => ({
    programs: state.programs.map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p),
  })),

  deleteProgram: (id) => set(state => ({
    programs: state.programs.filter(p => p.id !== id),
    selectedProgramId: state.selectedProgramId === id ? null : state.selectedProgramId,
  })),

  duplicateProgram: (id) => {
    const source = get().programs.find(p => p.id === id);
    if (!source) return '';
    const newId = uuid();
    const now = new Date().toISOString();
    const copy: Program = {
      ...source,
      id: newId,
      name: `${source.name} (Copy)`,
      status: 'Draft',
      createdAt: now,
      updatedAt: now,
      agents: source.agents.map(a => ({ ...a, id: uuid() })),
      connections: [],
    };
    set(state => ({ programs: [...state.programs, copy], selectedProgramId: newId }));
    return newId;
  },

  addAgent: (programId, agent) => set(state => ({
    programs: state.programs.map(p =>
      p.id === programId ? { ...p, agents: [...p.agents, agent], updatedAt: new Date().toISOString() } : p
    ),
  })),

  updateAgent: (programId, agentId, updates) => set(state => ({
    programs: state.programs.map(p =>
      p.id === programId
        ? { ...p, agents: p.agents.map(a => a.id === agentId ? { ...a, ...updates } : a), updatedAt: new Date().toISOString() }
        : p
    ),
  })),

  removeAgent: (programId, agentId) => set(state => ({
    programs: state.programs.map(p =>
      p.id === programId
        ? {
            ...p,
            agents: p.agents.filter(a => a.id !== agentId),
            connections: p.connections.filter(c => c.sourceAgentId !== agentId && c.targetAgentId !== agentId),
            updatedAt: new Date().toISOString(),
          }
        : p
    ),
  })),

  addConnection: (programId, connection) => set(state => ({
    programs: state.programs.map(p =>
      p.id === programId ? { ...p, connections: [...p.connections, connection], updatedAt: new Date().toISOString() } : p
    ),
  })),

  removeConnection: (programId, connectionId) => set(state => ({
    programs: state.programs.map(p =>
      p.id === programId ? { ...p, connections: p.connections.filter(c => c.id !== connectionId), updatedAt: new Date().toISOString() } : p
    ),
  })),

  updateAgentPosition: (programId, agentId, position) => set(state => ({
    programs: state.programs.map(p =>
      p.id === programId
        ? { ...p, agents: p.agents.map(a => a.id === agentId ? { ...a, position } : a) }
        : p
    ),
  })),

  addConversation: (conv) => set(state => ({
    conversations: [conv, ...state.conversations],
  })),

  addMessageToConversation: (convId, message) => set(state => ({
    conversations: state.conversations.map(c =>
      c.id === convId ? { ...c, messages: [...c.messages, message] } : c
    ),
  })),
}));
