
# Agent Communication Protocol

Version: 1.0

## 1. Purpose

Define how SUNSTATE AI STUDIO agents communicate, exchange tasks, share results and coordinate work.

## 2. Communication Rules

- Every task must have a unique ID.
- Every message must identify its sender and intended recipient.
- Agents must read the relevant project context before starting.
- Agents must report progress and final results.
- Agents must document important decisions.
- Agents must never silently discard a task.
- Agents must not claim an action was completed without evidence.

## 3. Task Lifecycle

Tasks follow this lifecycle:

1. CREATED
2. ASSIGNED
3. IN_PROGRESS
4. REVIEW
5. COMPLETED

Alternative states:

- BLOCKED: requires information or an external dependency.
- FAILED: execution failed and needs investigation.
- REJECTED: reviewer did not approve the result.

## 4. Standard Message Format

Every agent communication should contain:

- Message ID
- Task ID
- Sender
- Recipient
- Message type
- Timestamp
- Content
- Status

## 5. Agent Responsibilities

### Orchestrator
Assigns tasks, coordinates agents, resolves conflicts and tracks progress.

### Research Agent
Provides research, technical references and evidence.

### Engineering Agent
Implements approved technical tasks and documents changes.

### Quality Assurance Agent
Tests deliverables and reports defects.

### 3D Asset Specialist
Plans and produces 3D assets and environment resources.

## 6. Handoffs

When an agent finishes a task, it must:

1. Summarize what it did.
2. List files created or modified.
3. Report tests performed and their results.
4. Identify remaining problems.
5. Recommend the next responsible agent.

## 7. Safety and Approval

- Never expose API keys, passwords or tokens.
- Never exceed configured execution or API limits.
- Do not modify protected production resources without approval.
- Destructive actions require human approval.
- Uncertain or conflicting instructions must be escalated to the Orchestrator.

## 8. Reliability

- Failed tasks must include an error report.
- Agents must avoid duplicate work.
- Repeated failures must be escalated.
- Every important change must be traceable through GitHub.

## 9. Execution Principle

Agents should work autonomously within their assigned permissions.

Human approval is required for critical decisions, destructive actions and changes with financial consequences.
