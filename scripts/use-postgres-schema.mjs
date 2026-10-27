import fs from "node:fs";

const path = "prisma/schema.prisma";
const source = fs.readFileSync(path, "utf8");
const next = source.replace(/provider\s*=\s*"sqlite"/, 'provider = "postgresql"');

if (next === source) {
  if (!source.includes('provider = "postgresql"')) {
    console.error("Prisma schema is neither sqlite nor postgresql.");
    process.exit(1);
  }
  console.log("Prisma schema already uses postgresql.");
} else {
  fs.writeFileSync(path, next);
  console.log("Prisma schema now uses postgresql.");
}

const lockPath = "prisma/migrations/migration_lock.toml";
if (fs.existsSync(lockPath)) {
  const lock = fs.readFileSync(lockPath, "utf8");
  const updated = lock.replace(/provider\s*=\s*"sqlite"/, 'provider = "postgresql"');
  if (updated !== lock) {
    fs.writeFileSync(lockPath, updated);
    console.log("Migration lock now uses postgresql.");
  }
}
