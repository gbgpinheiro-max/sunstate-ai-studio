
# SUNSTATE AI STUDIO — TASK BOARD

This file is the central task registry for the studio.

## Status Legend
- BACKLOG: Not started.
- READY: Defined and ready to execute.
- IN PROGRESS: Currently being worked on.
- REVIEW: Waiting for verification.
- DONE: Completed and tested.
- BLOCKED: Cannot proceed due to a dependency.

## Priority
- P0: Critical.
- P1: High.
- P2: Normal.
- P3: Low.

## Rules
1. Every task must have a clear objective.
2. Every task must define acceptance criteria.
3. Do not mark a task as DONE without evidence.
4. Keep tasks small and independently testable.
5. Report blockers instead of silently skipping them.
6. Do not overwrite working systems without a review.

## Active Milestone: Cloud Studio Foundation

### ST-001 — Repository Foundation
- Status: DONE
- Priority: P0
- Objective: Establish the repository and automated validation.
- Acceptance criteria:
  - GitHub repository exists.
  - Studio documentation exists.
  - GitHub Actions validation passes.

### ST-002 — PlayCanvas Integration Research
- Status: READY
- Priority: P0
- Objective: Determine how the studio can interact with PlayCanvas entirely through browser-based cloud tools.
- Acceptance criteria:
  - Identify available official integrations.
  - Identify browser-compatible editing options.
  - Identify authentication and permission requirements.
  - Confirm which operations can actually be automated.
  - No local installation required.

### ST-003 — AI Provider Integration Research
- Status: READY
- Priority: P0
- Objective: Evaluate realistic integrations for GPT, Claude and Gemini.
- Acceptance criteria:
  - Identify available official integration methods.
  - Check free-tier availability and limits.
  - Identify which providers support automated execution.
  - Never require billing without explicit approval.

### ST-004 — Automated Quality Assurance
- Status: BACKLOG
- Priority: P1
- Objective: Expand automated validation and testing.
- Acceptance criteria:
  - Automated checks run on code changes.
  - Failures are reported clearly.
  - Test evidence is retained.

## Task Template

### ST-XXX — Task Name
- Status: BACKLOG
- Priority: P2
- Owner: Unassigned
- Objective:
- Dependencies:
- Acceptance criteria:
- Evidence:
