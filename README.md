# bloop-cli

A coding agent for Avenx.js that runs in the terminal.

## Development

Bloop runs on Node.js 22.12 or later. Linting needs 22.13 or later.

```sh
npm ci
```

| Command             | Does                               |
| ------------------- | ---------------------------------- |
| `npm run build`     | Compiles to `dist/`                |
| `npm run dev`       | Runs the CLI from source           |
| `npm test`          | Runs the tests once                |
| `npm run lint`      | Runs ESLint and the Prettier check |
| `npm run typecheck` | Checks types without emitting      |

Pass flags to the CLI after `--`, for example `npm run dev -- --help`.
