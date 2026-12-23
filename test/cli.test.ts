import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';

function run(...args: string[]): string {
  return execFileSync(process.execPath, ['src/cli.ts', ...args], { encoding: 'utf8' });
}

test('prints a greeting', () => {
  assert.equal(run(), 'hello, world\n');
});

test('greets the given name', () => {
  assert.equal(run('umpty'), 'hello, umpty\n');
});
