import { AgentNode, Connection, ValidationError, AgentType } from '../types';
import { DEPENDENCY_RULES, COMPLIANCE_AGENTS, EXECUTION_AGENTS } from '../data/dependencyRules';
import { getAgentMeta } from '../data/agents';

function getAncestors(
  agentId: string,
  agents: AgentNode[],
  connections: Connection[]
): Set<AgentType> {
  const visited = new Set<string>();
  const ancestorTypes = new Set<AgentType>();
  const queue = [agentId];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);

    for (const conn of connections) {
      if (conn.targetAgentId === current) {
        const sourceAgent = agents.find(a => a.id === conn.sourceAgentId);
        if (sourceAgent) {
          ancestorTypes.add(sourceAgent.type);
          queue.push(sourceAgent.id);
        }
      }
    }
  }

  return ancestorTypes;
}

export function validateProgram(
  agents: AgentNode[],
  connections: Connection[]
): ValidationError[] {
  const errors: ValidationError[] = [];

  for (const agent of agents) {
    const rules = DEPENDENCY_RULES.filter(r => r.agentType === agent.type);
    const ancestors = getAncestors(agent.id, agents, connections);

    for (const rule of rules) {
      // Check required predecessors (at least one from each group must be upstream)
      for (const group of rule.requiredPredecessors) {
        const hasRequired = group.some(reqType => ancestors.has(reqType));
        if (!hasRequired) {
          errors.push({
            agentId: agent.id,
            agentName: agent.displayName,
            rule: rule.agentType,
            severity: 'error',
            message: rule.message,
          });
        }
      }

      // Check disallowed direct predecessors
      for (const disallowed of rule.disallowedDirectPredecessors) {
        const directParents = connections
          .filter(c => c.targetAgentId === agent.id)
          .map(c => agents.find(a => a.id === c.sourceAgentId))
          .filter(Boolean);

        if (directParents.some(p => p!.type === disallowed)) {
          errors.push({
            agentId: agent.id,
            agentName: agent.displayName,
            rule: rule.agentType,
            severity: 'error',
            message: `${getAgentMeta(disallowed).name} cannot directly precede ${agent.displayName}.`,
          });
        }
      }
    }
  }

  return errors;
}

export function computeComplianceCoverage(
  agents: AgentNode[],
  connections: Connection[]
): number {
  const executionAgents = agents.filter(a => EXECUTION_AGENTS.includes(a.type));
  if (executionAgents.length === 0) return 100;

  let covered = 0;
  for (const exec of executionAgents) {
    const ancestors = getAncestors(exec.id, agents, connections);
    if (COMPLIANCE_AGENTS.some(ca => ancestors.has(ca))) {
      covered++;
    }
  }
  return Math.round((covered / executionAgents.length) * 100);
}

export function computeComplianceRisk(
  agents: AgentNode[],
  connections: Connection[]
): 'Low' | 'Medium' | 'High' {
  const errors = validateProgram(agents, connections);
  const compCoverage = computeComplianceCoverage(agents, connections);

  if (errors.length === 0 && compCoverage === 100) return 'Low';
  if (errors.length <= 2 && compCoverage >= 75) return 'Medium';
  return 'High';
}

export function getChannelCoverage(agents: AgentNode[]): Record<string, boolean> {
  return {
    Email: agents.some(a => a.type === 'email-orchestration'),
    'SMS/Push': agents.some(a => a.type === 'sms-push-orchestration'),
    Web: agents.some(a => a.type === 'web-personalization'),
    'Paid Media': agents.some(a => a.type === 'media-buying'),
  };
}

export function getAgentCountByCategory(agents: AgentNode[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const agent of agents) {
    const meta = getAgentMeta(agent.type);
    counts[meta.category] = (counts[meta.category] || 0) + 1;
  }
  return counts;
}
