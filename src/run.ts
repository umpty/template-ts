import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';
import { greet } from './index.ts';

const usage = `usage: template-ts [--help] [--version] [name]

exit codes: 0 done, 1 failed, 2 wrong usage
example: template-ts world
`;

interface Output {
  write(text: string): unknown;
}

function parse(args: string[]) {
  const options = { help: { type: 'boolean', short: 'h' }, version: { type: 'boolean' } } as const;
  const { values, positionals } = parseArgs({ args, options, allowPositionals: true });
  const [name = 'world', ...rest] = positionals;
  if (rest.length > 0) {
    throw new TypeError(`Unexpected argument '${rest.join(' ')}'`);
  }
  return { ...values, name };
}

export function run(args: string[], out: Output, err: Output): number {
  let command: ReturnType<typeof parse>;
  try {
    command = parse(args);
  } catch (error) {
    const problem = String(error).replace(/^\w+( \[\w+\])?: /, '');
    err.write(`template-ts: ${problem}\n${usage}`);
    return 2;
  }
  if (command.help) {
    out.write(usage);
  } else if (command.version) {
    const { version } = createRequire(import.meta.url)('../package.json');
    out.write(`${version}\n`);
  } else {
    out.write(`${greet(command.name)}\n`);
  }
  return 0;
}
