/**
 * Route /governed-actions: "Governed Action Approval UI". REFERENCE.
 * https://docs.copilotkit.ai/human-in-the-loop/governed-actions
 *
 * There is no Angular page for this. The docs sidebar links the shared page,
 * which ships only React (TSX) plus a LangGraph Python tool. Per the user's
 * decision, every snippet is shown as published, with no Angular port and no
 * demo.
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel } from '../components/ui';

@Component({
  selector: 'app-governed-actions-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, DocSample],
  template: `
    <app-route-header path="/governed-actions" />

    <div class="space-y-6">
      <ui-callout title="Reference only: the docs ship only React for this page" tone="warn">
        The Angular sidebar links a framework-neutral page. Its UI code is React
        (<code>useInterrupt</code>, <code>useHumanInTheLoop</code> from
        <code>&#64;copilotkit/react-core/v2</code>), and its agent code is a LangGraph Python tool,
        not the Claude Agent SDK. Everything is quoted below as published. Nothing is mounted or
        ported. The Angular APIs for the same two paths are on
        <a routerLink="/pausing-for-input" class="underline">Pausing the Agent for Input</a>
        (<code>injectInterrupt</code>) and the
        <a routerLink="/human-in-the-loop" class="underline">HITL Overview</a>
        (<code>registerHumanInTheLoop</code>).
      </ui-callout>

      <ui-panel heading="What is this?">
        <p class="mb-2 text-sm">
          Some agent actions are safe to run at once. Others should be blocked, or paused for user
          approval, before they cause side effects. The approval UI shows the user:
        </p>
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li><strong>What</strong> the agent wants to do</li>
          <li><strong>Why</strong> it wants to do it</li>
          <li><strong>Which reference or policy decision</strong> produced the verdict</li>
          <li><strong>What happens next</strong> if the user approves or rejects it</li>
        </ul>
        <p class="mt-2 text-sm">
          The doc's examples: sending an email, updating a record, creating a ticket, applying a
          discount, or calling any write API.
        </p>
      </ui-panel>

      <ui-panel heading="Action envelope">
        <p class="mb-3 text-sm">
          Keep the approval payload small, serializable and vendor-neutral.
        </p>
        <ui-doc-sample caption="GovernedAction (inline in the doc)" [code]="envelope" language="typescript" />
        <table class="mt-4 w-full text-left text-sm">
          <thead>
            <tr class="border-b border-[var(--line)]">
              <th class="py-2 pr-4 font-semibold">Verdict</th>
              <th class="py-2 font-semibold">UI behavior</th>
            </tr>
          </thead>
          <tbody>
            <tr class="border-b border-[var(--line)]">
              <td class="py-2 pr-4"><code>allow</code></td>
              <td class="py-2">Execute the action without asking again, optionally with an audit note.</td>
            </tr>
            <tr class="border-b border-[var(--line)]">
              <td class="py-2 pr-4"><code>deny</code></td>
              <td class="py-2">Don't execute the action. Close the request without asking the user.</td>
            </tr>
            <tr>
              <td class="py-2 pr-4"><code>require_approval</code></td>
              <td class="py-2">Render an approval card, and execute only if the user approves.</td>
            </tr>
          </tbody>
        </table>
      </ui-panel>

      <ui-panel heading="Inline approval with useInterrupt">
        <p class="mb-3 text-sm">
          If the runtime can pause a run, model the approval as an interrupt. The sample reads the
          action from <code>interrupt.metadata.action</code> (a standard AG-UI interrupt) or from
          <code>event.value</code> (a custom <code>on_interrupt</code> event, where
          <code>interrupt</code> is <code>null</code>; a JSON string is parsed).
        </p>
        <ui-doc-sample caption="GovernedActionApproval (React, inline in the doc)" [code]="interruptTsx" language="typescript" />
        <p class="mt-4 mb-3 text-sm">
          On resume, the agent executes only when it receives an approval for the same action id
          and reference. The doc's agent side is LangGraph, not the Claude Agent SDK:
        </p>
        <ui-doc-sample caption="agent.py (LangGraph)" [code]="agentPy" language="python" />
        <p class="mt-3 text-sm">
          For other frameworks the doc points to
          <a routerLink="/pausing-for-input" class="underline">Pausing the Agent for Input</a>. The
          Angular version of that page shows no backend. This repo's Claude-side interrupt glue is
          <code>backend/agents/interactivity.py</code>.
        </p>
      </ui-panel>

      <ui-panel heading="Tool-call approval with useHumanInTheLoop">
        <p class="mb-3 text-sm">
          For pauses the LLM starts, register the checkpoint as a human-in-the-loop frontend tool.
          The model calls <code>approve_governed_action</code>, the UI renders the card, and the tool
          result tells the agent whether it may continue.
        </p>
        <ui-doc-sample caption="GovernedActionTool (React, inline in the doc)" [code]="hitlTsx" language="typescript" />
        <p class="mt-3 text-sm">
          The doc's check: ask the agent to send an email. The card shows the tool, the reference
          and the arguments. Click <strong>Reject</strong>, and the agent replies that it didn't send
          the email.
        </p>
      </ui-panel>

      <ui-panel heading="Recommended guardrails">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li>Check policy on the server before presenting the approval, not only in the browser.</li>
          <li>
            Include a stable <code>action.id</code> and <code>reference</code>, so an approval can't be
            replayed for a different action.
          </li>
          <li>Show the exact action arguments before the user approves.</li>
          <li>
            Treat <code>deny</code> as final for that action. Don't execute a denied side effect from
            a later UI callback.
          </li>
          <li>
            Log the proposal, verdict, user decision and execution result, so the action can be
            audited.
          </li>
        </ul>
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly envelope = `type GovernedAction = {
  id: string;
  summary: string;
  tool: string;
  reference: string;
  verdict: "allow" | "deny" | "require_approval";
  arguments: Record<string, unknown>;
};`;

  protected readonly interruptTsx = `import { useEffect } from "react";
import { useInterrupt } from "@copilotkit/react-core/v2";

function GovernedActionApproval() {
  useInterrupt({
    render: ({ event, interrupt, resolve, cancel }) => {
      const action = (interrupt?.metadata?.action ??
        parseInterruptValue(event.value)?.action) as GovernedAction | undefined;

      if (!action) {
        return null;
      }

      return (
        <GovernedActionCard
          action={action}
          onApprove={() =>
            resolve({
              approved: true,
              actionId: action.id,
              reference: action.reference,
            })
          }
          onReject={() =>
            resolve({
              approved: false,
              actionId: action.id,
              reference: action.reference,
            })
          }
          onBlock={() => cancel()}
        />
      );
    },
  });

  return null;
}

// A custom-event interrupt can send its value as a JSON string.
function parseInterruptValue(value: unknown): { action?: unknown } | undefined {
  if (typeof value !== "string") return value as { action?: unknown } | undefined;
  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

function GovernedActionCard({
  action,
  onApprove,
  onReject,
  onBlock,
}: {
  action: GovernedAction;
  onApprove: () => void;
  onReject: () => void;
  onBlock: () => void;
}) {
  useEffect(() => {
    if (action.verdict === "allow") onApprove();
    if (action.verdict === "deny") onBlock();
  }, [action.id, action.verdict]);

  const status =
    action.verdict === "allow"
      ? "Allowed by policy"
      : action.verdict === "deny"
        ? "Blocked by policy"
        : "User approval required";

  return (
    <section className="rounded-lg border p-4 shadow-sm">
      <div className="space-y-1">
        <p className="text-sm font-medium">{status}</p>
        <h3 className="text-base font-semibold">{action.summary}</h3>
        <p className="text-sm text-muted-foreground">Tool: {action.tool}</p>
        <p className="text-sm text-muted-foreground">
          Reference: {action.reference}
        </p>
      </div>

      <pre className="mt-3 overflow-auto rounded bg-muted p-3 text-xs">
        {JSON.stringify(action.arguments, null, 2)}
      </pre>

      {action.verdict === "require_approval" && (
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={onApprove}>
            Approve and run
          </button>
          <button type="button" onClick={onReject}>
            Reject
          </button>
        </div>
      )}
    </section>
  );
}`;

  protected readonly agentPy = `import hashlib
import json

from langchain_core.tools import tool
from langgraph.types import interrupt


@tool
def send_email(to: str, subject: str, body: str) -> str:
    """Send an email. The user must approve it first."""
    arguments = {"to": to, "subject": subject, "body": body}
    action = {
        # Derive the id from the arguments: LangGraph runs the tool again on resume.
        "id": hashlib.sha256(json.dumps(arguments, sort_keys=True).encode()).hexdigest()[:16],
        "summary": f"Send an email to {to}",
        "tool": "send_email",
        "reference": "policy:outbound-email",
        "verdict": "require_approval",
        "arguments": arguments,
    }

    response = interrupt({"action": action})

    if (
        isinstance(response, dict)
        and response.get("approved")
        and response.get("actionId") == action["id"]
        and response.get("reference") == action["reference"]
    ):
        deliver_email(to, subject, body)  # your own email client
        return f"Email sent to {to}."

    return "The user did not approve this action. The email was not sent."`;

  protected readonly hitlTsx = `import { ToolCallStatus, useHumanInTheLoop } from "@copilotkit/react-core/v2";
import { z } from "zod";

const governedActionSchema = z.object({
  id: z.string(),
  summary: z.string(),
  tool: z.string(),
  reference: z.string(),
  verdict: z.enum(["allow", "deny", "require_approval"]),
  arguments: z.record(z.unknown()),
});

function GovernedActionTool() {
  useHumanInTheLoop(
    {
      name: "approve_governed_action",
      description:
        "Ask the user to approve a governed side-effect action before it runs.",
      parameters: governedActionSchema,
      render: ({ args, status, respond }) => {
        if (status !== ToolCallStatus.Executing || !respond) {
          return null;
        }

        return (
          <GovernedActionCard
            action={args}
            onApprove={() =>
              respond({
                approved: true,
                actionId: args.id,
                reference: args.reference,
              })
            }
            onReject={() =>
              respond({
                approved: false,
                actionId: args.id,
                reference: args.reference,
              })
            }
            onBlock={() =>
              respond({
                approved: false,
                actionId: args.id,
                reference: args.reference,
              })
            }
          />
        );
      },
    },
    [],
  );

  return null;
}`;
}
