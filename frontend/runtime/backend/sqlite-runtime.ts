/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/agent-runner
 * Section: "Bounding in-memory history", step 2: "Pass a `SqliteAgentRunner`
 * as `runner`, with a file path as `dbPath`."
 *
 * The `runner` option applies to a whole `CopilotRuntime`, so swapping the
 * harness runtime (server.ts) to SQLite would change persistence for every
 * page's agent, including `default`. Instead this file runs the doc's
 * snippet as a SECOND, separate runtime on its own port
 * (`PORT + 1`, i.e. http://localhost:8201/api/copilotkit by default).
 *
 * Verbatim from the doc:
 *   new CopilotRuntime({
 *     agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
 *     runner: new SqliteAgentRunner({ dbPath: ... }),
 *   })
 *
 * Harness glue (minimal, and only this):
 *   - `dbPath` is `frontend/.data/threads.db` instead of the doc's
 *     "./data/threads.db", resolved from this file so the cwd does not matter,
 *     and the `.data` directory is created first (better-sqlite3 does not
 *     create parent directories).
 *   - an extra `echo` agent (the doc's EchoAgent from "Write your own AG-UI
 *     agent") so persistence can be tested without OPENAI_API_KEY. The doc's
 *     `default` BuiltInAgent is kept; it needs the key at request time.
 *   - the HTTP listener (`createCopilotNodeListener`, the same handler
 *     server.ts uses), wrapped in `startSqliteRuntime()` so a port clash logs
 *     instead of crashing the main runtime.
 */
import { mkdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';

import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from '@copilotkit/runtime/v2/node';
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";

import { EchoAgent } from './echo-agent';

// frontend/.data/threads.db (this file is frontend/runtime/backend/sqlite-runtime.ts).
const dataDir = join(__dirname, '..', '..', '.data');
export const sqliteDbPath = join(dataDir, 'threads.db');

export function startSqliteRuntime(port: number): void {
  try {
    mkdirSync(dataDir, { recursive: true });

    const runtime = new CopilotRuntime({
      agents: {
        default: new BuiltInAgent({ model: "openai/gpt-6-luna" }),
        echo: new EchoAgent(),
      },
      runner: new SqliteAgentRunner({ dbPath: sqliteDbPath }),
    });

    const server = createServer(
      createCopilotNodeListener({
        runtime,
        basePath: '/api/copilotkit',
        cors: true,
      }),
    );
    server.on('error', (error) => {
      console.error(`[backend] SQLite runtime could not listen on :${port}: ${String(error)}`);
    });
    server.listen(port, () => {
      console.log(
        `[backend] SQLite-runner runtime at http://localhost:${port}/api/copilotkit (db: ${sqliteDbPath})`,
      );
    });
  } catch (error) {
    console.error(`[backend] SQLite runtime failed to start: ${String(error)}`);
  }
}
