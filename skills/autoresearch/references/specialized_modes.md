# Specialized Modes for Autoresearch

## :security
Autonomous STRIDE/OWASP audits using adversarial refinement.
*(Refer to current personas: Script Kiddie, Sophisticated Attacker, etc.)*

## :ship
Universal shipping workflow.
- **Workflow**: Checklist → Verification → PR/Deploy.
- **Modes**: `--checklist-only` for readiness checks.
- **Domains**: Code, content, marketing, sales, research, design.

## :predict
Multi-persona prediction and analysis.
- **Chain**: `--chain debug` for deep analysis.
- **Goal**: Get expert opinions from multiple angles before starting.

## :learn
Autonomous documentation engine.
- **Modes**:
  - `--mode init`: Scout codebase and generate initial docs.
  - `--mode update`: Refresh existing docs after changes.
  - `--mode check`: Identify stale or missing documentation.
- **Validation**: Ensures docs match actual code behavior.

## :reason
Adversarial refinement and blind judge panels.
- **Protocol**: Isolated multi-agent debate to converge on architecture or subjective content.
- **Chain**: `--chain predict` to iterate based on expert feedback.

## :debug & :fix
Autonomous scientific investigation.
- **:debug**: Identify root causes through falsifiable experiments.
- **:fix**: Iterative repair until all errors (tests, lint, types) are resolved.
- **Combined**: `:debug --fix` to hunt and repair in one go.

## :scenario
Exploration of edge cases across 12 dimensions:
1.  **Abuse**: Malicious use.
2.  **Concurrency**: Simultaneous requests.
3.  **Failover**: Dependency failure.
4.  **Privacy**: Data leaks.
5.  **Scale**: 10x traffic/data.
6.  **Latency**: Slow network.
7.  **Data Integrity**: Corruption checks.
8.  **Resource Exhaustion**: Memory leaks/OOM.
9.  **Compliance**: Regulations.
10. **Usability**: Poor accessibility.
11. **Localization**: Languages/timezones.
12. **Maintenance**: Long-term technical debt.
