/**
 * Harness glue: the live probes for "Runtime HTTP endpoints"
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/runtime-endpoints),
 * one per route the doc lists that is safe to call. Each `expect` paraphrases
 * what the doc says the route returns on this repo's setup (multi-route
 * `createCopilotNodeListener`, default InMemoryAgentRunner, no Intelligence,
 * no `identifyUser`).
 *
 * The `run` probes target `backend-echo` (the doc's EchoAgent, in-process, no
 * model) so no probe ever calls an LLM. Later probes read the thread it created.
 */
import { runAgentInput, type EndpointProbe } from './endpoint-probe';

export const RUNTIME_URL = 'http://localhost:8570/api/copilotkit'; // CHANGED: harness port (doc: 8200), QA-RULES §4

export const multiRouteProbes: EndpointProbe[] = [
  {
    label: 'Runtime info',
    method: 'GET',
    url: `${RUNTIME_URL}/info`,
    expect: 'JSON describing the registered agents, under the keys the frontend must use.',
  },
  {
    label: 'Inspector metadata',
    method: 'GET',
    url: `${RUNTIME_URL}/inspector-metadata`,
    expect:
      '204 with Cache-Control: no-store, private, because this runtime is not backed by Intelligence.',
  },
  {
    label: 'Start an agent run (backend-echo)',
    method: 'POST',
    url: `${RUNTIME_URL}/agent/backend-echo/run`,
    body: runAgentInput('hello'),
    expect:
      'An SSE stream of AG-UI events (no Intelligence, so not JSON). EchoAgent replies "You said: hello".',
  },
  {
    label: 'Connect to the thread',
    method: 'POST',
    url: `${RUNTIME_URL}/agent/backend-echo/connect`,
    body: { ...runAgentInput('hello'), messages: [] },
    expect: 'An SSE stream that resumes the thread: here, a replay of the finished run.',
  },
  {
    label: 'Stop with a body that carries another key',
    method: 'POST',
    url: `${RUNTIME_URL}/agent/backend-echo/stop/{threadId}`,
    body: { notRunId: 'x' },
    expect: '400, stops nothing.',
  },
  {
    label: 'Stop with no body',
    method: 'POST',
    url: `${RUNTIME_URL}/agent/backend-echo/stop/{threadId}`,
    expect: 'Stops the in-progress run on the thread. There is none: the echo run already finished.',
  },
  {
    label: 'Transcribe (no body)',
    method: 'POST',
    url: `${RUNTIME_URL}/transcribe`,
    expect: 'The doc only says it transcribes audio. No transcription service is configured here.',
  },
];

export const threadRouteProbes: EndpointProbe[] = [
  {
    label: 'Seed a thread (run backend-echo)',
    method: 'POST',
    url: `${RUNTIME_URL}/agent/backend-echo/run`,
    body: runAgentInput('seed the thread routes'),
    expect: 'SSE events. This creates the thread the next probes read.',
  },
  {
    label: 'List threads',
    method: 'GET',
    url: `${RUNTIME_URL}/threads`,
    expect:
      '403 on InMemoryAgentRunner without identifyUser, unless threads: { access: "open" } is set.',
  },
  {
    label: 'List threads with agentId',
    method: 'GET',
    url: `${RUNTIME_URL}/threads?agentId=default`,
    expect:
      'Still 403. agentId is required only with Intelligence; the 403 is about caller identity.',
  },
  {
    label: 'Thread messages',
    method: 'GET',
    url: `${RUNTIME_URL}/threads/{threadId}/messages`,
    expect:
      'The thread’s full message history. Without identifyUser the thread id works as a capability.',
  },
  {
    label: 'Thread events',
    method: 'GET',
    url: `${RUNTIME_URL}/threads/{threadId}/events`,
    expect: '{ "events": [...] }, the compacted AG-UI event stream.',
  },
  {
    label: 'Thread state',
    method: 'GET',
    url: `${RUNTIME_URL}/threads/{threadId}/state`,
    expect: 'The thread’s last state snapshot.',
  },
  {
    label: 'Clear threads',
    method: 'POST',
    url: `${RUNTIME_URL}/threads/clear`,
    expect: '403 without identifyUser unless threads: { access: "open" } is set.',
  },
];

export const failureProbes: EndpointProbe[] = [
  {
    label: 'Connect to an agent id that is not registered',
    method: 'POST',
    url: `${RUNTIME_URL}/agent/not-registered/connect`,
    body: { ...runAgentInput('hello'), messages: [] },
    expect: `404 {"error":"Agent not found","message":"Agent '<id>' does not exist"}.`,
  },
  {
    label: 'Single-route info envelope against this multi-route runtime',
    method: 'POST',
    url: RUNTIME_URL,
    body: { method: 'info' },
    expect:
      'A single-route provider against a multi-route Runtime "posts an envelope the Runtime does not accept".',
  },
];
