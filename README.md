# Design Patterns

A personal practice repository for learning classic Gang of Four design patterns in TypeScript.

Each pattern starts from a deliberately bad piece of code — a function or class full of `if/else` branches, tangled responsibilities, or hard-coded side effects. That original snippet is kept as a comment at the top of each `main.ts` so the refactor can be compared against its starting point. The rest of the folder is the same behavior rebuilt with the pattern applied.

## Patterns

| Folder | Pattern | Exercise |
|---|---|---|
| `strategy/` | Strategy | Shipping cost calculator with one branch per delivery method |
| `factory/` | Factory Method | Report exporter branching on `"csv"` / `"json"` |
| `abstract-factory/` | Abstract Factory | Form builder branching on a light/dark theme |
| `builder/` | Builder | Product search query with many optional parameters |
| `command/` | Command | Text editor with undo/redo history |
| `observer/` | Observer | Inventory whose stock updates trigger email/web/log side effects |

Every folder is self-contained and exposes a `main.ts` entry point that runs the example.

## Requirements

- Node.js 18+
- npm

## Setup

```bash
npm install
```

## Running an example

Examples run directly from TypeScript source via [`tsx`](https://tsx.is/) — no build step:

```bash
npx tsx strategy/main.ts
npx tsx factory/main.ts
npx tsx abstract-factory/main.ts
npx tsx builder/main.ts
npx tsx command/main.ts
npx tsx observer/main.ts
```

Output goes to the console.

## Type checking

`tsconfig.json` uses `strict` mode plus `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`. To check the whole repo without emitting files:

```bash
npx tsc --noEmit
```
