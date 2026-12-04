# Review angles — auto-entreprise

The project-specific part of `/review-plan` and `/review-code`; the procedure is in
[`consolidate.md`](consolidate.md).

## Plan

1. **Product and consistency**: is Today described as the code really does it? Does the target
   contradict a decision or a backlog ticket? What does the user see, what breaks in the current
   behaviour, and do the business and tax rules still hold?
2. **Architecture and data**: fit with `CLAUDE.md` and the existing patterns (API Platform first,
   one store per domain, single owner of each piece of data), wrong layer, reuse of what exists;
   migration of the existing data and rollback; API contract between backend and frontend; security
   and access.
3. **Simplicity and tests**: is there a simpler way? Is it oversized for a small one-person app,
   with steps that could be dropped or merged? What is missing (an edge case, an error path)? Does
   the test plan prove each behaviour? Where does the scope creep?

## Code

1. **Correctness**: bugs, edge cases, behaviour that differs from the plan, regressions of the
   current behaviour, migrations against existing data, business and tax rules.
2. **Security and conventions**: access control, input validation, uploads, secrets; `CLAUDE.md`
   conventions and architecture, the decisions, duplication with existing code.
3. **Tests**: does each behaviour change have a test that would fail without it (the "Writing tests"
   rules of `CLAUDE.md`), are the changed lines covered (`.claude/scripts/php-coverage.sh` for PHP),
   are the tests testing the right thing.
