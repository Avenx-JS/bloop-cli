import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import pkg from '../../package.json' with { type: 'json' };

const root = fileURLToPath(new URL('../../', import.meta.url));

function bloop(args: string[], nodeArgs: string[] = []) {
  return spawnSync(process.execPath, ['--import', 'tsx', ...nodeArgs, 'src/cli/bloop.ts', ...args], {
    cwd: root,
    encoding: 'utf8',
  });
}

describe('bloop', () => {
  it('prints the version from package.json', () => {
    const result = bloop(['--version']);
    expect(result.stdout).toBe(`${pkg.version}\n`);
    expect(result.status).toBe(0);
  });

  it('prints usage', () => {
    const result = bloop(['--help']);
    expect(result.stdout).toContain('Usage: bloop');
    expect(result.status).toBe(0);
  });

  it('stops with exit code 2 on an unsupported Node version', () => {
    const fakeVersion =
      "Object.defineProperty(process, 'versions', { value: { ...process.versions, node: '18.19.0' } });";
    const result = bloop(['--version'], ['--import', `data:text/javascript,${encodeURIComponent(fakeVersion)}`]);
    expect(result.stderr).toBe(
      'Bloop needs Node.js 22.12 or later. You are using 18.19.0.\nUpdate Node.js: https://nodejs.org\n',
    );
    expect(result.stdout).toBe('');
    expect(result.status).toBe(2);
  });
});
