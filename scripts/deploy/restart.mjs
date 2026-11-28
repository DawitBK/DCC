#!/usr/bin/env node
/**
 * Restarts the two DCC processes after a release: ends both supervisors and their processes, then starts them again the way this machine
 * starts them. On the server that is the scheduled tasks DCC-Backend and DCC-Web (registered by scripts/windows/register-dcc-tasks.ps1), so that
 * what runs after a release is exactly what runs after a reboot. On a machine without those tasks (the mirror, a developer computer) it starts
 * the supervisors directly, hidden.
 *
 *   node scripts/deploy/restart.mjs --env <file>
 */
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..', '..');
const start = resolve(root, 'scripts/deploy/start.mjs');

/** True when the scheduled task exists (Windows only). */
export function taskExists(name, run = spawnSync) {
  if (process.platform !== 'win32') return false;
  return run('schtasks', ['/Query', '/TN', name], { windowsHide: true }).status === 0;
}

function main() {
  const args = process.argv.slice(2);
  const file = args[args.indexOf('--env') + 1];
  if (!file || file.startsWith('--')) {
    console.error('Usage: restart.mjs --env <file>');
    process.exitCode = 2;
    return;
  }
  const envFile = resolve(root, file);
  const run = (cmd, a) => spawnSync(cmd, a, { stdio: 'inherit', windowsHide: true });
  run(process.execPath, [start, 'stop', '--env', envFile]);
  if (taskExists('DCC-Backend') && taskExists('DCC-Web')) {
    for (const name of ['DCC-Backend', 'DCC-Web']) {
      const result = run('schtasks', ['/Run', '/TN', name]);
      if (result.status !== 0) {
        console.error(`Could not start the task ${name}.`);
        process.exitCode = 1;
        return;
      }
    }
    console.log('Started through the scheduled tasks DCC-Backend and DCC-Web.');
  } else {
    console.log('No scheduled tasks here: starting the supervisors directly.');
    process.exitCode = run(process.execPath, [start, 'all', '--env', envFile]).status ?? 1;
  }
}

if (process.argv[1]?.endsWith('restart.mjs')) main();
