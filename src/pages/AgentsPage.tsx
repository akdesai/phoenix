import { useState } from 'react';
import { getAgentsByCategory, CATEGORY_COLORS, CATEGORY_BG_COLORS } from '../data/agents';
import { useStore } from '../store/useStore';
import { SAMPLE_PROJECTS } from '../data/mockData';
import AgentIcon from '../components/common/AgentIcon';
import { AgentType, AgentConversation, ChatMessage } from '../types';
import { v4 as uuid } from 'uuid';
import { Send, Upload, ChevronDown, ChevronRight, MessageSquare, Clock } from 'lucide-react';

const agentsByCategory = getAgentsByCategory();

export default function AgentsPage() {
  const { conversations, addConversation, addMessageToConversation } = useStore();
  const [selectedAgent, setSelectedAgent] = useState<AgentType | null>(null);
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set(Object.keys(agentsByCategory)));
  const [message, setMessage] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const toggleCat = (cat: string) => {
    const next = new Set(expandedCats);
    if (next.has(cat)) next.delete(cat); else next.add(cat);
    setExpandedCats(next);
  };

  const selectedMeta = selectedAgent
    ? Object.values(agentsByCategory).flat().find(a => a.type === selectedAgent)
    : null;

  const agentConvs = conversations.filter(c => c.agentType === selectedAgent);

  const sendMessage = () => {
    if (!message.trim() || !selectedAgent) return;

    let convId = activeConvId;
    if (!convId) {
      const conv: AgentConversation = {
        id: uuid(),
        agentType: selectedAgent,
        messages: [],
        createdAt: new Date().toISOString(),
        projectName: selectedProject || undefined,
      };
      addConversation(conv);
      convId = conv.id;
      setActiveConvId(conv.id);
    }

    const userMsg: ChatMessage = {
      id: uuid(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };
    addMessageToConversation(convId, userMsg);

    // Simulate agent response
    setTimeout(() => {
      const agentMsg: ChatMessage = {
        id: uuid(),
        role: 'agent',
        content: `Thank you for your query about "${message.slice(0, 50)}...". As the ${selectedMeta?.name}, I've analyzed the request. Based on the current campaign parameters and ${selectedProject ? `the "${selectedProject}" project context` : 'general context'}, here is my recommendation:\n\n1. Review the current audience segments for alignment with the campaign objectives\n2. Ensure compliance checkpoints are properly configured\n3. Consider A/B testing the proposed variants before full rollout\n\nWould you like me to elaborate on any of these points?`,
        timestamp: new Date().toISOString(),
      };
      addMessageToConversation(convId!, agentMsg);
    }, 800);

    setMessage('');
  };

  const activeConv = conversations.find(c => c.id === activeConvId);

  return (
    <div className="flex h-full">
      {/* Left: Agent Library */}
      <div className="w-72 border-r border-slate-200 bg-white overflow-y-auto shrink-0">
        <div className="p-4 border-b border-slate-200">
          <h2 className="font-semibold text-slate-900 text-sm">Marketing Agents</h2>
        </div>
        <div className="p-2">
          {Object.entries(agentsByCategory).map(([cat, agents]) => (
            <div key={cat} className="mb-1">
              <button
                onClick={() => toggleCat(cat)}
                className="w-full flex items-center gap-2 px-2 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-50 rounded"
              >
                {expandedCats.has(cat) ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[cat as keyof typeof CATEGORY_COLORS] }}
                />
                {cat}
              </button>
              {expandedCats.has(cat) && (
                <div className="ml-4 space-y-0.5">
                  {agents.map(agent => (
                    <button
                      key={agent.type}
                      onClick={() => { setSelectedAgent(agent.type); setActiveConvId(null); }}
                      className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-sm transition-colors ${
                        selectedAgent === agent.type
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <AgentIcon icon={agent.icon} className="w-4 h-4" />
                      <span className="truncate">{agent.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Right: Agent Interaction */}
      <div className="flex-1 flex flex-col">
        {selectedMeta ? (
          <>
            {/* Agent Header */}
            <div
              className="p-4 border-b border-slate-200"
              style={{ backgroundColor: CATEGORY_BG_COLORS[selectedMeta.category as keyof typeof CATEGORY_BG_COLORS] }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: CATEGORY_COLORS[selectedMeta.category as keyof typeof CATEGORY_COLORS], color: 'white' }}
                >
                  <AgentIcon icon={selectedMeta.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">{selectedMeta.name}</h2>
                  <p className="text-xs text-slate-500">{selectedMeta.category}</p>
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-600">{selectedMeta.description}</p>
            </div>

            {/* Project selector & past conversations */}
            <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3 bg-white">
              <select
                className="text-sm border border-slate-200 rounded-md px-2 py-1.5 bg-white flex-1 max-w-xs"
                value={selectedProject}
                onChange={e => setSelectedProject(e.target.value)}
              >
                <option value="">Select a project...</option>
                {SAMPLE_PROJECTS.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              {agentConvs.length > 0 && (
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  {agentConvs.length} past conversation{agentConvs.length > 1 ? 's' : ''}
                  <select
                    className="text-xs border border-slate-200 rounded px-1.5 py-1 bg-white"
                    value={activeConvId || ''}
                    onChange={e => setActiveConvId(e.target.value || null)}
                  >
                    <option value="">New conversation</option>
                    {agentConvs.map(c => (
                      <option key={c.id} value={c.id}>
                        {new Date(c.createdAt).toLocaleString()} {c.projectName ? `(${c.projectName})` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
              {activeConv?.messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-lg px-4 py-2.5 rounded-xl text-sm whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'bg-primary-600 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-700 rounded-bl-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              )) || (
                <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                  <div className="text-center">
                    <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>Start a conversation with {selectedMeta.name}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-slate-200">
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100" title="Upload file">
                  <Upload className="w-5 h-5" />
                </button>
                <input
                  className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder={`Ask ${selectedMeta.name} something...`}
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                />
                <button
                  onClick={sendMessage}
                  disabled={!message.trim()}
                  className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-400">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-lg">Select an agent to start a conversation</p>
              <p className="text-sm mt-1">Choose from the agent library on the left</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
