# project-inspector-cli

A small command-line tool that inspects a Node.js project folder and prints useful information about it.

Built with TypeScript and Node's built-in `fs` / `path` — no external runtime dependencies.

## What it does

Three small commands, run against any folder:

| Command   | What it shows                                                            |
| --------- | ------------------------------------------------------------------------ |
| `inspect` | File/folder counts, whether `package.json` and `src/` exist, TODO count  |
| `package` | Contents of `package.json`: name, version, scripts and dependencies      |
| `todos`   | All `TODO` and `FIXME` comments in source files, with file and line info |

`node_modules`, `dist`, `build` and `.git` are always excluded.

## Requirements

- Node.js 18 or later

## Install

```bash
git clone https://github.com/Gonulaldek/project-inspector-cli
cd project-inspector-cli
npm install
```

## Usage

```bash
# folder summary
npm run start -- inspect .

# package.json info
npm run start -- package .

# scan for TODO/FIXME
npm run start -- todos .
```

The path argument is optional. If you omit it, the tool uses the current directory.

You can also point any command at another folder:

```bash
npm run start -- inspect ../some-other-project
npm run start -- todos /path/to/my/app
```

## Example output

### `inspect`

```
Inspecting: /Users/melih/projects/my-app

  Files:           42
  Folders:         8
  package.json:    yes
  src/ folder:     yes
  TODO/FIXME:      5

(node_modules, dist, build and .git are excluded from all counts.)
```

### `package`

```
Package info: /Users/melih/projects/my-app/package.json

  Name:    my-app
  Version: 0.1.0

  Scripts:
    start  tsx src/index.ts
    build  tsc

  Dependencies:
    (none)

  DevDependencies:
    @types/node  ^20.11.0
    tsx          ^4.7.0
    typescript   ^5.3.0
```

### `todos`

```
Scanning for TODO/FIXME in: /Users/melih/projects/my-app

  src/index.ts:14       // TODO: handle the --help flag explicitly
  src/utils/walker.ts:8 // FIXME: skip symlinks to avoid loops

Total: 2 TODO/FIXME comments
```

## How it scans

The `todos` command (and the TODO counter inside `inspect`) only scans these file extensions:

```
.ts  .js  .jsx  .tsx  .html  .css
```

A match is any line containing the word `TODO` or `FIXME` (word boundary, case-sensitive).

## Project structure

```
project-inspector-cli/
├── src/
│   ├── index.ts              # CLI entry, command router
│   ├── commands/
│   │   ├── inspect.ts        # `inspect` command
│   │   ├── packageInfo.ts    # `package` command
│   │   └── todos.ts          # `todos` command
│   └── utils/
│       ├── fileWalker.ts     # recursive directory walker with skip dirs
│       └── readJson.ts       # safe JSON reader
├── package.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Build (optional)

By default, `npm run start` runs the TypeScript source directly via `tsx` — no build step needed.

To produce compiled JavaScript in `dist/`:

```bash
npm run build
node dist/index.js inspect .
```

## Roadmap

Possible later additions, kept out of v1 to keep the scope clean:

- `--json` output for piping into other tools
- Optional include/exclude flags for paths
- Extra extensions for the TODO scanner (e.g. `.md`, `.py`)
- Group TODOs by file in `todos`

## License

MIT — see `package.json`.

---

**Author:** Melih Gönülal · [github.com/Gonulaldek](https://github.com/Gonulaldek)
