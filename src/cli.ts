#!/usr/bin/env node
import { greet } from './index.ts';

process.stdout.write(`${greet(process.argv[2] ?? 'world')}\n`);
