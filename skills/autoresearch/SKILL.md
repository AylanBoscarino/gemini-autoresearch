---
name: autoresearch
description: Autonomous improvement engine. Supports slash commands like /autoresearch, /autoresearch:plan, /autoresearch:security, /autoresearch:debug, /autoresearch:fix, /autoresearch:ship, /autoresearch:scenario, /autoresearch:predict, /autoresearch:learn, and /autoresearch:reason. Use for iterative codebase optimization, bug hunting, security audits, and automated documentation.
---

# Autoresearch

## Overview
Autoresearch is an autonomous engine that uses a "Review → Strategy → Experiment → Verify" loop to achieve specific goals. It supports interactive setup and specialized workflows.

## Commands

| Command | Action |
| :--- | :--- |
| `/autoresearch` | Run the autonomous iteration loop (unlimited or `Iterations: N`). |
| `/autoresearch:plan` | Interactive wizard to define Goal, Scope, Metric, and Verification. |
| `/autoresearch:security` | Autonomous STRIDE + OWASP + red-team security audit. |
| `/autoresearch:ship` | Universal shipping workflow (code, content, marketing, sales, research, design). |
| `/autoresearch:debug` | Autonomous bug-hunting loop (scientific method). |
| `/autoresearch:fix` | Autonomous fix loop (iteratively repair errors). |
| `/autoresearch:scenario` | Scenario-driven use case generator (edge cases, situations). |
| `/autoresearch:predict` | Multi-persona prediction and analysis. |
| `/autoresearch:learn` | Autonomous documentation engine (scout, generate, update, validate). |
| `/autoresearch:reason` | Adversarial refinement and blind judge panels. |

## Interactive Wizard (The `AskUserQuestion` Protocol)
When any command is invoked without sufficient arguments, you **MUST** use the `ask_user` tool to guide the user through a multi-step setup:
1.  **Context**: Ask for the target files or module.
2.  **Metric**: Ask what mechanical metric should be improved (or use `:plan` to help them choose).
3.  **Constraints**: Ask for any `Guard:` commands (e.g., "Must pass `npm test`").

## Core Protocol & Guards
For any modification loop:
1.  **Baseline**: Measure current state.
2.  **Guard Check**: If a `Guard: <command>` is provided, run it first. If it fails, the environment is unstable; notify the user.
3.  **Iteration**: Apply changes and verify.
4.  **Final Guard**: Before committing, the `Guard: <command>` **must** pass.

## Specialized Mode Details
Refer to [specialized_modes.md](references/specialized_modes.md) for:
- **:security**: Persona-based red-teaming.
- **:scenario**: 12 dimensions of edge-case exploration.
- **:ship**: Checklists and deployment workflows.
- **:predict**: Multi-agent persona chains.
- **:learn**: Documentation "scout and fix" loops.
- **:reason**: Adversarial debate protocol.

## Result Logging
Every iteration must be logged using `scripts/log_result.cjs` to maintain `results.tsv`.
`Timestamp | Mode | Iteration | Metric Name | Before | After | Change | Status | Commit Hash`

## Examples
- `/autoresearch:debug --fix Iterations: 10`
- `/autoresearch:security Guard: npm run lint`
- `/autoresearch:scenario --domain software --format test-scenarios`
- `/autoresearch:learn --mode update`
