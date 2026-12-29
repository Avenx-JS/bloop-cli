// Runs on Node versions that Bloop does not support, so this file must only use
// old syntax and must not import anything.

/**
 * Checks whether Bloop can run on a Node.js version.
 * @param version - Version without a leading "v", such as "22.12.0"
 */
export function isSupportedNodeVersion(version: string): boolean {
  const parts = version.split('.');
  const major = Number(parts[0]);
  const minor = Number(parts[1]);
  return major > 22 || (major === 22 && minor >= 12);
}

/**
 * Builds the message for users whose Node.js version is too old.
 * @param version - Version without a leading "v", such as "18.19.0"
 */
export function unsupportedNodeMessage(version: string): string {
  return (
    'Bloop needs Node.js 22.12 or later. You are using ' + version + '.\n' + 'Update Node.js: https://nodejs.org\n'
  );
}
