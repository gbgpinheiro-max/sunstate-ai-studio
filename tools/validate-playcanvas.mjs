
#!/usr/bin/env node

/**
 * SUNSTATE AI STUDIO
 * PlayCanvas Validator
 *
 * Verifica sintaxe JavaScript e JSON.
 * Não executa nem modifica os arquivos do jogo.
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = path.resolve("playcanvas-scripts");

const jsExtensions = new Set([".js", ".mjs", ".cjs"]);
const jsonExtension = ".json";

async function collectFiles(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true
  });

  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await collectFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }

  return files.sort();
}

async function main() {
  let files;

  try {
    files = await collectFiles(root);
  } catch (error) {
    console.error("Erro ao acessar playcanvas-scripts/:", error.message);
    process.exit(2);
  }

  const scripts = files.filter(file =>
    jsExtensions.has(path.extname(file))
  );

  const jsonFiles = files.filter(file =>
    path.extname(file) === jsonExtension
  );

  let failures = 0;

  if (scripts.length === 0 && jsonFiles.length === 0) {
    console.log("Nenhum script ou JSON encontrado ainda.");
    console.log("Validador pronto para quando os arquivos forem adicionados.");
    return;
  }

  for (const file of scripts) {
    const result = spawnSync(
      process.execPath,
      ["--check", file],
      { encoding: "utf8" }
    );

    if (result.status !== 0) {
      failures++;
      console.error("\nFALHA:", file);
      console.error(result.stderr || result.stdout);
    } else {
      console.log("OK — JavaScript:", file);
    }
  }

  for (const file of jsonFiles) {
    try {
      JSON.parse(await readFile(file, "utf8"));
      console.log("OK — JSON:", file);
    } catch (error) {
      failures++;
      console.error("\nFALHA:", file);
      console.error(error.message);
    }
  }

  if (failures > 0) {
    console.error(`\nValidação falhou: ${failures} arquivo(s).`);
    process.exit(1);
  }

  console.log("\nValidação concluída com sucesso!");
}

await main();
