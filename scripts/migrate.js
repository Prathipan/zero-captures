import { readFile } from "node:fs/promises";
import { query } from "../app/utils/db.server.js";
import { config } from "process";

async function loadSql(path) {
  return (await readFile(new URL(path, import.meta.url))).toString();
}

async function main() {
  try {
    const schema = await loadSql("../db/schema.sql");
    const seed = await loadSql("../db/seed.sql");
    console.log("Applying schema...");
    await query(schema);
    console.log("Inserting seed data...");
    await query(seed);
    console.log("Database ready.");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

main();
