/**
 * Harness glue, not from the docs: probes the Copilot Runtime's HTTP routes
 * from the browser and shows each request's URL, status and body.
 *
 * Used by the Backend · Runtime pages to check what
 * https://docs.copilotkit.ai/angular/claude-sdk-python/backend/runtime-endpoints
 * says each route returns, against the runtime that is actually running.
 *
 * Probes run in order, so a later probe can read the thread an earlier `run`
 * created. `{threadId}` and `{uuid}` in a URL or body are replaced when the
 * probes run: `{threadId}` with the group's thread id (fixed if
 * `threadId` is given, fresh per run otherwise), `{uuid}` with a new id each
 * time it appears.
 */
import { Component, afterNextRender, input, signal } from '@angular/core';

export interface EndpointProbe {
  label: string;
  method: 'GET' | 'POST';
  url: string;
  /** JSON body for a POST. Strings are sent as-is. */
  body?: unknown;
  /** What the doc says should come back. */
  expect: string;
}

interface ProbeResult {
  url: string;
  status: string;
  ok: boolean;
  contentType: string;
  body: string;
  ms: number;
}

const MAX_BODY = 4000;

/** A minimal AG-UI RunAgentInput with one user message. */
export function runAgentInput(text: string): Record<string, unknown> {
  return {
    threadId: '{threadId}',
    runId: '{uuid}',
    messages: [{ id: '{uuid}', role: 'user', content: text }],
    tools: [],
    context: [],
    state: {},
    forwardedProps: {},
  };
}

@Component({
  selector: 'app-endpoint-probe',
  template: `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center gap-3 text-sm">
        <button
          type="button"
          class="rounded-md border border-[var(--line-strong)] bg-[var(--surface)] px-3 py-1.5 font-medium hover:bg-[var(--surface-sunken)] disabled:opacity-50"
          [disabled]="running()"
          (click)="runAll()"
        >
          {{ running() ? 'Probing…' : results().length ? 'Probe again' : 'Run probes' }}
        </button>
        @if (activeThread()) {
          <span class="font-mono text-xs text-[var(--ink-soft)]">threadId = {{ activeThread() }}</span>
        }
      </div>

      <ol class="space-y-3">
        @for (probe of probes(); track $index; let i = $index) {
          <li class="rounded-lg border border-[var(--line)] p-3 text-sm">
            <div class="flex flex-wrap items-baseline gap-2">
              <span class="font-semibold text-[var(--ink)]">{{ probe.label }}</span>
              @if (results()[i]; as r) {
                <span
                  class="rounded px-1.5 py-0.5 font-mono text-xs"
                  [class]="r.ok ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-900'"
                  >{{ r.status }}</span
                >
                <span class="text-xs text-[var(--ink-soft)]">{{ r.contentType }} · {{ r.ms }} ms</span>
              }
            </div>
            <div class="mt-1 font-mono text-xs break-all text-[var(--ink-soft)]">
              {{ probe.method }} {{ results()[i]?.url ?? probe.url }}
            </div>
            <div class="mt-1 text-xs text-[var(--ink-soft)]"><strong>Doc says:</strong> {{ probe.expect }}</div>
            @if (results()[i]; as r) {
              <pre
                class="mt-2 max-h-64 overflow-auto rounded bg-slate-900 p-2 text-xs leading-relaxed whitespace-pre-wrap text-slate-100"
                >{{ r.body || '(empty body)' }}</pre
              >
            }
          </li>
        }
      </ol>
    </div>
  `,
})
export class EndpointProbeList {
  readonly probes = input.required<EndpointProbe[]>();
  /** Run as soon as the page renders in the browser. */
  readonly autoRun = input(true);
  /** Reuse one thread id across runs (e.g. to test persistence). */
  readonly threadId = input<string>();

  protected readonly results = signal<ProbeResult[]>([]);
  protected readonly running = signal(false);
  protected readonly activeThread = signal<string | undefined>(undefined);

  constructor() {
    afterNextRender(() => {
      if (this.autoRun()) void this.runAll();
    });
  }

  protected async runAll(): Promise<void> {
    this.running.set(true);
    this.results.set([]);
    const threadId = this.threadId() ?? `probe-${crypto.randomUUID().slice(0, 8)}`;
    this.activeThread.set(this.probes().some((p) => this.mentionsThread(p)) ? threadId : undefined);
    const done: ProbeResult[] = [];
    for (const probe of this.probes()) {
      done.push(await this.runOne(probe, threadId));
      this.results.set([...done]);
    }
    this.running.set(false);
  }

  private mentionsThread(probe: EndpointProbe): boolean {
    return (probe.url + JSON.stringify(probe.body ?? '')).includes('{threadId}');
  }

  private fill(text: string, threadId: string): string {
    return text
      .replaceAll('{threadId}', threadId)
      .replace(/\{uuid\}/g, () => crypto.randomUUID());
  }

  private async runOne(probe: EndpointProbe, threadId: string): Promise<ProbeResult> {
    const url = this.fill(probe.url, threadId);
    const started = performance.now();
    try {
      const init: RequestInit = { method: probe.method };
      if (probe.body !== undefined) {
        const raw = typeof probe.body === 'string' ? probe.body : JSON.stringify(probe.body);
        init.body = this.fill(raw, threadId);
        init.headers = { 'content-type': 'application/json' };
      }
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      init.signal = controller.signal;
      const response = await fetch(url, init);
      const text = await response.text();
      clearTimeout(timer);
      return {
        url,
        status: `${response.status}${response.statusText ? ' ' + response.statusText : ''}`,
        ok: response.ok,
        contentType: response.headers.get('content-type') ?? 'no content-type',
        body: this.pretty(text),
        ms: Math.round(performance.now() - started),
      };
    } catch (error) {
      return {
        url,
        status: 'network error',
        ok: false,
        contentType: '-',
        body: `${String(error)}\n\nIs the runtime running? (cd frontend && npm run runtime)`,
        ms: Math.round(performance.now() - started),
      };
    }
  }

  private pretty(text: string): string {
    let out = text;
    try {
      out = JSON.stringify(JSON.parse(text), null, 2);
    } catch {
      // SSE or plain text: shown as received.
    }
    return out.length > MAX_BODY ? `${out.slice(0, MAX_BODY)}\n… (${out.length - MAX_BODY} more characters)` : out;
  }
}
