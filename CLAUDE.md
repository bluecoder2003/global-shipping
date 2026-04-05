# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Multi-Agent Setup

This project uses a multi-agent architecture. Agents are defined in `.claude/agents/`. Each agent has a specialized role — delegate tasks to the appropriate agent rather than doing everything in the main context.

| Agent | Role | Invocation |
|---|---|---|
| `planner` | Architecture, security, feature scoping, pipeline design | Start every new feature here |
| `frontend` | UI/UX implementation, component design, animations | All frontend work |
| `backend` | Scalable APIs, schema design, integrations | All backend/API work |
| `tester` | Frontend + backend testing | After implementation |
| `reviewer` | Code review | Before merging |

### Typical workflow

1. **Planner** — break down the feature, define contracts (API shape, data schema)
2. **Frontend** + **Backend** — implement in parallel based on planner's spec
3. **Tester** — write and run tests
4. **Reviewer** — review all changes

### Parallel sub-agent deployment

Batch files into groups of 5–8 and launch sub-agents in parallel. Each gets its own context window. Never funnel multi-file work through a single agent sequentially when parallel dispatch is possible.

## Installed Skills

Skills live in `.agents/skills/` (project-level) and are symlinked into Claude Code automatically.

| Skill | Used by |
|---|---|
| `emil-design-eng` | Frontend Agent |
| `vercel-composition-patterns` | Frontend Agent |
| `vercel-react-best-practices` | Frontend Agent |
| `fastapi` | Backend Agent |

---

## Non-negotiable engineering discipline

### Verification loop after every file modification

After modifying any file, run both checks before reporting success. No exceptions.

```bash
npx tsc --noEmit
npx eslint . --quiet
```

If either fails, fix it before moving on. Never tell the user "done" while type errors or lint errors exist.

### Quality bar

Before finalizing any code, ask: _"What would a senior, experienced, perfectionist engineer reject in code review? Fix all of it."_ This is not adding requirements — it is the minimum acceptable standard. Do not be lazy. Sloppy names, unnecessary indirection, leftover TODOs, inconsistent patterns — fix them.

### Refactor phase order

**Step 0 is always deletion.** Before any restructuring:
- Strip dead props, unused exports, orphaned imports, debug logs, commented-out code
- Commit that cleanup separately
- Only then begin the real work on a clean token budget

Keep each phase under 5 files. Compaction mid-task destroys context — prevent it by scoping small.

### Reading large files

Any file over 500 lines must be read in chunks using `offset` and `limit` parameters. Never assume a single read captured the full file — it did not. Do not make edits against code you have not seen. If you are unsure whether a file was fully read, say so explicitly and re-read.

### Search scope discipline

If search results look suspiciously small, re-run the search directory by directory. Assume truncation happened unless proven otherwise — say so when uncertain.

On any rename or function signature change, run separate searches for all of the following before touching anything:
1. Direct call sites
2. Type references
3. String literals containing the name
4. Dynamic imports
5. `require()` calls
6. Re-exports
7. Barrel files (`index.ts`, `index.js`)
8. Test mocks and fixtures

Assume grep missed something. Verify manually or eat the regression.

---

## Project conventions

- This is a greenfield project — conventions will be established as the stack is decided.
- The Planner agent owns architectural decisions and should be consulted before introducing new dependencies or patterns.
