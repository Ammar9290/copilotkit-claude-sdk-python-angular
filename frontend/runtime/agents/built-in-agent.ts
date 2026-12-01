/**
 * Runtime agents and options for the sidebar section: Agent capabilities
 * (Built-in Agent pages and Sub-agents).
 *
 * server.ts merges `agents` into the runtime's agents map and spreads
 * `runtimeOptions` into the `CopilotRuntime` constructor. Keys must not
 * collide with `default` or with another section's keys.
 *
 * The Built-in Agent pages document CopilotKit's TypeScript `BuiltInAgent`,
 * which runs inside this Node runtime rather than in the Python backend. Each
 * snippet that is complete as published lives verbatim in its own module under
 * runtime/built-in-agent/ and is registered here under its own agent ID.
 * Snippets that are not complete (undefined helpers, top-level await) are shown
 * on their pages as doc samples and are not imported.
 *
 * None of these constructors needs a key: `BuiltInAgent` resolves its model
 * string on each run, and the AI SDK provider factories read their API key
 * lazily, so a missing OPENAI_API_KEY (etc.) fails that agent's run, not the
 * runtime's boot. No lazy glue is needed.
 */
import { HttpAgent, type AbstractAgent } from '@ag-ui/client';
import type { CopilotRuntime } from '@copilotkit/runtime/v2';

// Server Tools
import { builtInAgent as serverToolsAgent } from '../built-in-agent/server-tools';
// MCP Servers
import { builtInAgent as mcpAgent } from '../built-in-agent/mcp-servers';
// Model Selection
import { agent as modelOpenAI } from '../built-in-agent/model-selection/openai';
import { agent as modelAnthropic } from '../built-in-agent/model-selection/anthropic';
import { agent as modelGoogle } from '../built-in-agent/model-selection/google';
import { agent as modelMiniMax } from '../built-in-agent/model-selection/minimax';
import { agent as modelOpenRouter } from '../built-in-agent/model-selection/openrouter';
// Advanced Configuration
import { agent as advToolChoice } from '../built-in-agent/advanced-configuration/tool-choice';
import { agent as advPrompt } from '../built-in-agent/advanced-configuration/system-prompt';
import { agent as advGeneration } from '../built-in-agent/advanced-configuration/generation';
import { agent as advOpenAIReasoning } from '../built-in-agent/advanced-configuration/openai-reasoning';
import { agent as advAnthropicThinking } from '../built-in-agent/advanced-configuration/anthropic-thinking';
import { agent as advOverridable } from '../built-in-agent/advanced-configuration/overridable';
import { agent as advForwarding } from '../built-in-agent/advanced-configuration/forwarding';
import { agent as advUrlDownload } from '../built-in-agent/advanced-configuration/url-download';

// Sub-agents: backend/agents/subagents_agent.py, mounted at POST /subagents.
const subagentsUrl =
  process.env['CLAUDE_SUBAGENTS_URL'] ?? 'http://localhost:8000/subagents';

export const agents: Record<string, AbstractAgent> = {
  'builtin-server-tools': serverToolsAgent,

  'builtin-mcp': mcpAgent,

  'builtin-model': modelOpenAI,
  'builtin-model-anthropic': modelAnthropic,
  'builtin-model-google': modelGoogle,
  'builtin-model-minimax': modelMiniMax,
  'builtin-model-openrouter': modelOpenRouter,

  'builtin-advanced-tool-choice': advToolChoice,
  'builtin-advanced-prompt': advPrompt,
  'builtin-advanced-generation': advGeneration,
  'builtin-advanced-openai-reasoning': advOpenAIReasoning,
  'builtin-advanced-anthropic-thinking': advAnthropicThinking,
  'builtin-advanced-overridable': advOverridable,
  'builtin-advanced-forwarding': advForwarding,
  'builtin-advanced-url-download': advUrlDownload,

  subagents: new HttpAgent({ url: subagentsUrl }),
};

export const runtimeOptions: Partial<ConstructorParameters<typeof CopilotRuntime>[0]> = {};
