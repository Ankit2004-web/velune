import { spawn } from "node:child_process";

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit", env: process.env, shell: true });
    const stop = (signal) => child.kill(signal);
    process.on("SIGTERM", () => stop("SIGTERM"));
    process.on("SIGINT", () => stop("SIGINT"));
    child.on("error", reject);
    child.on("exit", (code) => resolve(code ?? 0));
  });
}

const prepared = await run("node", ["scripts/use-postgres-schema.mjs"]);
if (prepared !== 0) process.exit(prepared);

const pushed = await run("npx", ["prisma", "db", "push", "--skip-generate", "--accept-data-loss"]);
if (pushed !== 0) process.exit(pushed);

const port = process.env.PORT || "10000";
const server = await run("npx", ["next", "start", "--hostname", "0.0.0.0", "--port", port]);
process.exit(server);
