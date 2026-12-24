#!/usr/bin/env node
import { run } from './run.ts';

process.stdout.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code !== 'EPIPE' && error.code !== 'EOF') {
    process.stderr.write(`template-ts: ${error.message}\n`);
    process.exitCode = 1;
  }
});
process.exitCode = run(process.argv.slice(2), process.stdout, process.stderr);
