const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const scenariosPath = path.resolve(__dirname, 'scenarios.json');
if (!fs.existsSync(scenariosPath)) {
  console.error('Error: scenarios.json not found.');
  process.exit(1);
}

let scenarios;
try {
  scenarios = JSON.parse(fs.readFileSync(scenariosPath, 'utf8')).scenarios || {};
} catch (err) {
  console.error('Error: invalid scenarios.json:', err.message);
  process.exit(1);
}

const args = process.argv.slice(2);
const scenarioId = args.find((arg) => !arg.startsWith('-'));
const playwrightFlags = args.filter((arg) => arg.startsWith('-'));

if (!scenarioId) {
  console.log('Usage: npm run test:scenario <scenario_id> [-- <playwright_flags>]\n');
  console.log('Available scenarios:');
  for (const [id, files] of Object.entries(scenarios)) {
    console.log(`  - ${id}: ${files.join(' -> ')}`);
  }
  process.exit(0);
}

const testFiles = scenarios[scenarioId];
if (!testFiles) {
  console.error(`Error: scenario "${scenarioId}" is not defined in scenarios.json.`);
  process.exit(1);
}

console.log(`Running scenario "${scenarioId}" (${testFiles.length} step(s), fail-fast enabled)`);

let failed = false;
const summary = [];

for (let i = 0; i < testFiles.length; i += 1) {
  const file = testFiles[i];
  const label = `[${i + 1}/${testFiles.length}]`;

  if (failed) {
    console.log(`${label} SKIPPED ${file} (previous step failed)`);
    summary.push({ file, status: 'SKIPPED' });
    continue;
  }

  console.log(`\n${label} RUNNING ${file}`);
  const result = spawnSync('npx', ['playwright', 'test', file, ...playwrightFlags], {
    stdio: 'inherit',
    shell: true,
  });

  if (result.status === 0) {
    summary.push({ file, status: 'PASSED' });
  } else {
    summary.push({ file, status: 'FAILED' });
    failed = true;
  }
}

console.log('\nExecution Summary:');
for (const [idx, item] of summary.entries()) {
  console.log(`  ${idx + 1}. [${item.status}] ${item.file}`);
}

process.exit(failed ? 1 : 0);
