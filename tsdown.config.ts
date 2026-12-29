import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/cli/bloop.ts'],
  format: 'esm',
  platform: 'node',
  target: 'node22.12',
  fixedExtension: false,
  dts: false,
});
