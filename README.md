# Gemini Autoresearch Extension

An autonomous "improvement engine" for Gemini CLI, inspired by [uditgoenka/autoresearch](https://github.com/uditgoenka/autoresearch).

## Philosophy

**Constraint + Mechanical Metric + Autonomous Iteration = Compounding Gains.**

This project is a Gemini CLI Extension that provides both Agent Skills and Slash Commands for autonomous codebase optimization.

## Commands

All commands are now available via the slash (`/`) autocomplete in Gemini CLI.

| Command | What it does |
| :--- | :--- |
| `/autoresearch` | Run the autonomous iteration loop (unlimited). Add `Iterations: N` to stop after N. |
| `/autoresearch:plan` | Interactive wizard: Goal → Scope, Metric, Verify config. |
| `/autoresearch:security` | Autonomous STRIDE + OWASP + red-team security audit. |
| `/autoresearch:ship` | Universal shipping workflow (code, content, marketing, sales, research, design). |
| `/autoresearch:debug` | Autonomous bug-hunting loop — scientific method + iterative investigation. |
| `/autoresearch:fix` | Autonomous fix loop — iteratively repair errors until zero remain. |
| `/autoresearch:scenario` | Scenario-driven use case generator — explore situations, edge cases. |
| `/autoresearch:predict` | Multi-persona prediction and analysis. |
| `/autoresearch:learn` | Autonomous documentation engine — scout, generate, update, validate. |
| `/autoresearch:reason` | Adversarial refinement — blind judge panel for subjective content. |
| `Guard: <command>` | Optional safety net — must pass for changes to be kept. |

*All commands use `ask_user` for interactive setup when invoked without arguments.*

## Quick Decision Guide

| I want to... | Use |
| :--- | :--- |
| Improve test coverage / reduce bundle size / any metric | `/autoresearch` |
| Don't know what metric to use | `/autoresearch:plan` |
| Run a security audit | `/autoresearch:security` |
| Ship a PR / deployment / release | `/autoresearch:ship` |
| Optimize without breaking existing tests | Add `Guard: npm test` |
| Hunt all bugs in a codebase | `/autoresearch:debug` |
| Fix all errors (tests, types, lint) | `/autoresearch:fix` |
| Debug then auto-fix | `/autoresearch:debug --fix` |
| Check if something is ready to ship | `/autoresearch:ship --checklist-only` |
| Explore edge cases for a feature | `/autoresearch:scenario` |
| Generate test scenarios | `/autoresearch:scenario --domain software --format test-scenarios` |
| Generate docs for a new codebase | `/autoresearch:learn --mode init` |
| Update existing docs after changes | `/autoresearch:learn --mode update` |
| Debate an architecture decision | `/autoresearch:reason --domain software` |

## Installation

To install this extension locally:

1.  Clone or navigate to this directory.
2.  Install the extension:
    ```bash
    gemini extensions install .
    ```
3.  Reload the CLI commands:
    ```bash
    /commands reload
    ```

## Author

AylanBoscarino
