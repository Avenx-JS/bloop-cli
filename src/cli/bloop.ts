#!/usr/bin/env node
// Entry point. It has to load on old Node versions to print a readable message,
// so it must only use old syntax. The only static import allowed here is the
// version check; everything else belongs behind the dynamic import below.
import { isSupportedNodeVersion, unsupportedNodeMessage } from './node-version.js';

const version = process.versions.node;

if (isSupportedNodeVersion(version)) {
  import('./index.js')
    .then((cli) => {
      return cli.run(process.argv);
    })
    .catch((error: unknown) => {
      console.error(error);
      process.exitCode = 1;
    });
} else {
  process.stderr.write(unsupportedNodeMessage(version));
  process.exitCode = 2;
}
