/**
 * Harness glue: live probes for "AgentRunner and persistence"
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/agent-runner).
 *
 * Two runtimes answer here:
 *   - :8200, the harness runtime (server.ts). It passes no `runner`, so it
 *     runs the default InMemoryAgentRunner.
 *   - :8201, the doc's SqliteAgentRunner snippet, started by
 *     runtime/backend/sqlite-runtime.ts and writing frontend/.data/threads.db.
 *
 * Every run goes to an echo agent (the doc's EchoAgent): no model, no key.
 */
import { runAgentInput, type EndpointProbe } from '../runtime-endpoints/endpoint-probe';

export const IN_MEMORY_URL = 'http://localhost:8570/api/copilotkit'; // CHANGED: harness port (doc: 8200), QA-RULES §4
export const SQLITE_URL = 'http://localhost:8572/api/copilotkit'; // CHANGED: harness port (doc: 8201), QA-RULES §4

/** Fixed, so a reload after a runtime restart reads the same thread. */
export const PERSISTENT_THREAD_ID = 'agent-runner-sqlite-persistence';

export const inMemoryProbes: EndpointProbe[] = [
  {
    label: 'InMemory: run backend-echo',
    method: 'POST',
    url: `${IN_MEMORY_URL}/agent/backend-echo/run`,
    body: runAgentInput('hello from the in-memory runner'),
    expect: 'SSE events.',
  },
  {
    label: 'InMemory: thread messages',
    method: 'GET',
    url: `${IN_MEMORY_URL}/threads/{threadId}/messages`,
    expect:
      'InMemoryAgentRunner opts in to serving the thread routes from its local store: 200 with the history.',
  },
  {
    label: 'InMemory: list threads',
    method: 'GET',
    url: `${IN_MEMORY_URL}/threads`,
    expect: '403, because there is no identifyUser.',
  },
];

export const sqliteReadProbes: EndpointProbe[] = [
  {
    label: 'SQLite runtime info',
    method: 'GET',
    url: `${SQLITE_URL}/info`,
    expect: 'Lists the doc’s default BuiltInAgent plus the echo agent.',
  },
  {
    label: 'SQLite: connect to the persistent thread',
    method: 'POST',
    url: `${SQLITE_URL}/agent/echo/connect`,
    body: { ...runAgentInput(''), messages: [] },
    expect:
      'Replays every run stored for the thread, including runs written before the runtime restarted. Empty on the very first visit.',
  },
  {
    label: 'SQLite: thread messages',
    method: 'GET',
    url: `${SQLITE_URL}/threads/{threadId}/messages`,
    expect: 'SqliteAgentRunner opts out of local thread routes, so the read routes answer 422.',
  },
  {
    label: 'SQLite: list threads',
    method: 'GET',
    url: `${SQLITE_URL}/threads`,
    expect:
      'A read route on SqliteAgentRunner, so 422. (The warn callout also says GET /threads returns 403 without identifyUser.)',
  },
];

export const sqliteWriteProbes: EndpointProbe[] = [
  {
    label: 'SQLite: run echo on the persistent thread',
    method: 'POST',
    url: `${SQLITE_URL}/agent/echo/run`,
    body: runAgentInput('remember me ({uuid})'),
    expect: 'SSE events. The run is written to frontend/.data/threads.db.',
  },
];
