## QA

Level 2 (ts-vitest), recorded in `qa.json`. Run the commands through qa-run so the results are recorded:

- test: `npm test`
- typecheck: `npm run typecheck`
- validate: none
- mutation: `npm run mutation -- --concurrency 2`, scope: the pure logic files listed in `qa.json`, break 84

Run: `node ~/.claude/qa/run.mjs <test|typecheck|validate|mutation|all|show>`. Work is not done until a recorded green test run exists after the last change; a change inside the mutation scope also needs `mutation --changed <files>`.
A full mutation run takes over two hours: start it detached. `reports/` and `.stryker-tmp` are ignored by git. The pixel suite and e2e are not part of QA or CI mutation runs.
