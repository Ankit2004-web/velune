import { spawnSync } from "node:child_process";

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit", env: process.env, shell: true });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

process.env.PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD = "1";
if (!process.env.NODE_OPTIONS) {
  process.env.NODE_OPTIONS = "--max-old-space-size=384";
}

run("npm", ["ci", "--include=dev", "--ignore-scripts"]);
run("node", ["scripts/use-postgres-schema.mjs"]);

if (!process.env.DATABASE_URL) {
  console.log("DATABASE_URL is unset during build. Prisma will generate against a placeholder.");
  process.env.DATABASE_URL = "postgresql://build:build@127.0.0.1:5432/build";
}

run("npx", ["prisma", "generate"]);
run("npm", ["run", "build"]);
