// Runs a command against the test database, and refuses when that would be the live one.
//
//   node scripts/require-test-db.mjs npx prisma db execute --file prisma/sql/x.sql
//
// .env holds the live DATABASE_URL. .env.local holds the test one.
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { parse } from "dotenv";

function refuse(reason) {
  console.error(`Refusing to run: ${reason}`);
  process.exit(1);
}

async function databaseUrl(file) {
  try {
    return parse(await readFile(file, "utf8")).DATABASE_URL || null;
  } catch {
    return null;
  }
}

/** Neon serves one database under two hosts: "ep-x.region" and "ep-x-pooler.region". */
function host(url) {
  try {
    return new URL(url).hostname.toLowerCase().replace("-pooler.", ".");
  } catch {
    return null;
  }
}

const [live, test] = await Promise.all([databaseUrl(".env"), databaseUrl(".env.local")]);
if (!live || !host(live)) refuse("cannot tell which database is live, because .env has no valid DATABASE_URL.");
if (!test) refuse("this is the live database. Put a test DATABASE_URL in .env.local first.");
if (!host(test)) refuse("the DATABASE_URL in .env.local is not valid.");
if (host(test) === host(live)) refuse("this is the live database. .env.local points at the same server as .env.");

const [command, ...args] = process.argv.slice(2);
if (!command) refuse("no command given.");

// npx is a .cmd file on Windows, which only starts through a shell
const shell = process.platform === "win32";
const quoted = shell ? args.map((a) => (/[\s"&|<>^]/.test(a) ? `"${a.replaceAll('"', '\\"')}"` : a)) : args;
const result = spawnSync(command, quoted, { stdio: "inherit", shell, env: { ...process.env, DATABASE_URL: test } });
if (result.error) refuse(result.error.message);
process.exit(result.status ?? 1);
