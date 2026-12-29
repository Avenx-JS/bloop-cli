import { Command } from 'commander';
import pkg from '../../package.json' with { type: 'json' };

/**
 * Runs the command line interface.
 * @param argv - Full argument list, as in `process.argv`
 */
export async function run(argv: string[]): Promise<void> {
  const program = new Command('bloop').description(pkg.description).version(pkg.version);

  await program.parseAsync(argv);
}
