import { describe, expect, it } from 'vitest';
import { isSupportedNodeVersion, unsupportedNodeMessage } from '../../src/cli/node-version.js';

describe('isSupportedNodeVersion', () => {
  it.each([
    ['18.19.0', false],
    ['22.11.0', false],
    ['22.12.0', true],
    ['24.0.0', true],
  ])('%s -> %s', (version, supported) => {
    expect(isSupportedNodeVersion(version)).toBe(supported);
  });
});

describe('unsupportedNodeMessage', () => {
  it('names the required and the current version', () => {
    expect(unsupportedNodeMessage('18.19.0')).toBe(
      'Bloop needs Node.js 22.12 or later. You are using 18.19.0.\nUpdate Node.js: https://nodejs.org\n',
    );
  });
});
