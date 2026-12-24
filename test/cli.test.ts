import assert from 'node:assert/strict';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { openSync } from 'node:fs';
import { devNull } from 'node:os';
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

test('prints the version', () => {
  assert.match(run('--version'), /^\d+\.\d+\.\d+\n$/);
});

test('prints help', () => {
  assert.match(run('--help'), /^usage: template-ts/);
});

for (const args of [['--unknown'], ['one', 'two']]) {
  test(`refuses ${args.join(' ')}`, () => {
    const result = spawnSync(process.execPath, ['src/cli.ts', ...args], { encoding: 'utf8' });
    assert.equal(result.status, 2);
    assert.match(result.stderr, /^template-ts: /);
  });
}

test('stops quietly when output is closed', async () => {
  const child = spawn(process.execPath, ['src/cli.ts'], { stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.destroy();
  let errors = '';
  child.stderr.on('data', (data) => {
    errors += data;
  });
  const [status] = await once(child, 'close');
  assert.deepEqual([status, errors], [0, '']);
});

test('reports output that cannot be written', () => {
  const result = spawnSync(process.execPath, ['src/cli.ts'], {
    stdio: ['ignore', openSync(devNull, 'r'), 'pipe'],
    encoding: 'utf8',
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /^template-ts: /);
});
