import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { test } from "node:test";

const exec = promisify(execFile);
const repoRoot = path.resolve(new URL("..", import.meta.url).pathname);

test("installer preserves unknown config keys and backs up replacements", async () => {
  const vault = await mkdtemp(path.join(os.tmpdir(), "journal-flow-vault-"));
  const backup = await mkdtemp(path.join(os.tmpdir(), "journal-flow-backup-"));
  try {
    await mkdir(path.join(vault, ".obsidian/plugins/quickadd"), { recursive: true });
    await writeFile(path.join(vault, ".obsidian/daily-notes.json"), JSON.stringify({ folder: "Old", template: "Old.md", format: "old", custom: true }));
    await writeFile(path.join(vault, ".obsidian/community-plugins.json"), JSON.stringify(["other-plugin"]));
    await writeFile(path.join(vault, ".obsidian/plugins/quickadd/manifest.json"), "{}\n");
    await mkdir(path.join(vault, "Templates"), { recursive: true });
    await writeFile(path.join(vault, "Templates/Periodic Review.md"), "Existing review template\n");
    const plan = await exec(process.execPath, [path.join(repoRoot, "setup/install.mjs"), "--vault", vault, "--dry-run", "--backup-dir", backup], { cwd: repoRoot });
    assert.match(plan.stdout, /PLAN copy Templates\/Periodic Review\.md/);
    assert.equal(await readFile(path.join(vault, "Templates/Periodic Review.md"), "utf8"), "Existing review template\n");
    assert.equal(JSON.parse(await readFile(path.join(vault, ".obsidian/daily-notes.json"), "utf8")).folder, "Old");

    await exec(process.execPath, [path.join(repoRoot, "setup/install.mjs"), "--vault", vault, "--apply", "--backup-dir", backup], { cwd: repoRoot });
    const verification = await exec(process.execPath, [path.join(repoRoot, "setup/verify.mjs"), "--vault", vault], { cwd: repoRoot });
    assert.match(verification.stdout, /PASS Daily Notes config/);

    const dailyConfig = JSON.parse(await readFile(path.join(vault, ".obsidian/daily-notes.json"), "utf8"));
    assert.deepEqual(dailyConfig, {
      folder: "Daily",
      template: "Templates/Daily Note.md",
      format: "YYYY-MM-DD/YYYY-MM-DD",
      custom: true,
    });
    assert.deepEqual(JSON.parse(await readFile(path.join(vault, ".obsidian/community-plugins.json"), "utf8")), ["other-plugin", "quickadd", "journal-flow-click-guard"]);
    await readFile(path.join(vault, ".obsidian/plugins/journal-flow-click-guard/manifest.json"));
    await readFile(path.join(vault, ".obsidian/plugins/journal-flow-click-guard/main.js"));
    await readFile(path.join(vault, ".obsidian/plugins/journal-flow-click-guard/card-click-guard.js"));
    assert.equal(
      await readFile(path.join(vault, "Templates/Periodic Review.md"), "utf8"),
      await readFile(path.join(repoRoot, "Templates/Periodic Review.md"), "utf8"),
    );
    assert.equal(await readFile(path.join(backup, "Templates/Periodic Review.md"), "utf8"), "Existing review template\n");
    await readFile(path.join(backup, ".obsidian/daily-notes.json"));
    await readFile(path.join(backup, ".obsidian/community-plugins.json"));
    await rm(path.join(vault, ".obsidian/community-plugins.json"));
    const missingPluginConfig = await exec(process.execPath, [path.join(repoRoot, "setup/verify.mjs"), "--vault", vault], { cwd: repoRoot });
    assert.match(missingPluginConfig.stdout, /community-plugins\.json is missing/);
  } finally {
    await rm(vault, { recursive: true, force: true });
    await rm(backup, { recursive: true, force: true });
  }
});

test("installer merges community plugins even when QuickAdd is not yet installed", async () => {
  const vault = await mkdtemp(path.join(os.tmpdir(), "journal-flow-vault-"));
  const backup = await mkdtemp(path.join(os.tmpdir(), "journal-flow-backup-"));
  try {
    await mkdir(path.join(vault, ".obsidian"), { recursive: true });
    await writeFile(path.join(vault, ".obsidian/community-plugins.json"), JSON.stringify(["existing-plugin"]));

    const { stdout } = await exec(
      process.execPath,
      [path.join(repoRoot, "setup/install.mjs"), "--vault", vault, "--apply", "--backup-dir", backup],
      { cwd: repoRoot },
    );

    assert.match(stdout, /REPORT QuickAdd is not installed; install it before enabling QuickAdd; Journal Flow Click Guard can be enabled independently\./);
    const communityPlugins = JSON.parse(await readFile(path.join(vault, ".obsidian/community-plugins.json"), "utf8"));
    assert.deepEqual(communityPlugins, ["existing-plugin", "quickadd", "journal-flow-click-guard"]);
    await readFile(path.join(vault, ".obsidian/plugins/journal-flow-click-guard/manifest.json"));
  } finally {
    await rm(vault, { recursive: true, force: true });
    await rm(backup, { recursive: true, force: true });
  }
});
