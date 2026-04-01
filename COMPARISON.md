# Comparison: Gemini Autoresearch vs. Claude Autoresearch

This document compares **Gemini Autoresearch** (this project) with **Claude Autoresearch** (the original project by uditgoenka).

| Feature | Claude Autoresearch (uditgoenka) | Gemini Autoresearch (this project) |
| :--- | :--- | :--- |
| **Platform** | Claude Code CLI | Gemini CLI |
| **Architecture** | Claude Code "Skills" and "Commands" | Gemini CLI "Skills" and "Sub-agents" |
| **Language** | Markdown-based instructions | Markdown-based `SKILL.md` + Node.js scripts |
| **Core Loop** | 8-phase protocol (Review → Change → Verify) | Identical 8-phase protocol |
| **Specialized Modes** | `:debug`, `:fix`, `:security`, `:reason`, `:scenario`, `:ship` | `:debug`, `:fix`, `:security`, `:reason`, `:scenario` |
| **Guard System** | Built-in command-based guards | Mandatory validation phase in Skill instructions |
| **Result Logging** | `results.tsv` + persistent folders | `results.tsv` via `log_result.cjs` |
| **Tool Access** | Native Claude Code tools (Files, Shell, Git) | Gemini CLI tools (`replace`, `run_shell_command`, `git`) |

## Key Differences

1.  **Skill System Integration**: Claude Autoresearch is built for the `.claude/skills` ecosystem. Gemini Autoresearch is a native `.skill` package for Gemini CLI, making it easier to distribute and install via `gemini skills install`.
2.  **Sub-agent Potential**: Gemini Autoresearch can leverage Gemini CLI's **Sub-agents** (like `generalist`) to offload heavy computation or long-running iterative tasks, keeping the main session history clean.
3.  **Deterministic Logging**: Gemini Autoresearch uses a dedicated Node.js script (`log_result.cjs`) for result logging, ensuring consistent TSV formatting across different environments.
4.  **Platform Primitives**: Claude Autoresearch relies on Claude Code's internal API for some features. Gemini Autoresearch uses standard shell commands and Gemini CLI's `replace` tool, making it highly portable.

## Shared Philosophy

Both projects are inspired by Andrej Karpathy's autoresearch script and adhere to the principle:
**Constraint + Mechanical Metric + Autonomous Iteration = Compounding Gains.**
