#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PKG_ROOT = path.resolve(__dirname, '..');

const registry = JSON.parse(
  fs.readFileSync(path.join(PKG_ROOT, 'registry.json'), 'utf8')
);
const REPOS = registry.repos;

function printHelp() {
  console.log(`
design-ui-ux-library — Fetch curated UI/UX design skills & animation repos directly from GitHub

Usage:
  npx design-ui-ux-library [options]

Options:
  --all              Clone all ${REPOS.length} repositories
  --design           Clone only design-skills/ (10 repos)
  --animation        Clone only animation/ (16 repos)
  --only <a,b,c>     Clone specific repos by slug (see --list)
  --dir <path>       Target directory (default: current directory)
  --keep-git         Keep nested .git folders (removed by default)
  --no-agents        Do not copy AGENTS.md to target directory
  --list             List all repositories, slugs, and upstream URLs
  -h, --help         Show this help message

Note:
  No third-party source code is bundled in this package. Every repository is
  shallow-cloned directly from its original GitHub source and governed by its
  own license.
`);
}

function printList() {
  const groups = ['design-skills', 'animation'];
  for (const group of groups) {
    const items = REPOS.filter((r) => r.group === group);
    console.log(`\n${group}/ (${items.length})`);
    console.log('-'.repeat(60));
    for (const r of items) {
      const cleanUrl = r.url.replace(/\.git$/, '');
      console.log(`  ${r.id.padEnd(22)} ${cleanUrl}`);
      console.log(`  ${''.padEnd(22)} ${r.description}`);
    }
  }
  console.log('');
}

function parseArgs(argv) {
  const opts = {
    all: false,
    design: false,
    animation: false,
    only: null,
    dir: process.cwd(),
    keepGit: false,
    copyAgents: true,
    list: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--all') opts.all = true;
    else if (arg === '--design') opts.design = true;
    else if (arg === '--animation') opts.animation = true;
    else if (arg === '--keep-git') opts.keepGit = true;
    else if (arg === '--no-agents') opts.copyAgents = false;
    else if (arg === '--list') opts.list = true;
    else if (arg === '-h' || arg === '--help') opts.help = true;
    else if (arg === '--only' && argv[i + 1]) {
      opts.only = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    } else if (arg.startsWith('--only=')) {
      opts.only = arg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean);
    } else if (arg === '--dir' && argv[i + 1]) {
      opts.dir = path.resolve(argv[++i]);
    } else if (arg.startsWith('--dir=')) {
      opts.dir = path.resolve(arg.slice('--dir='.length));
    } else {
      console.error(`Unknown option: ${arg}`);
      process.exit(1);
    }
  }
  return opts;
}

function ensureGit() {
  const res = spawnSync('git', ['--version'], { stdio: 'ignore' });
  if (res.status !== 0) {
    console.error('Error: git is required but was not found on your PATH.');
    process.exit(1);
  }
}

function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) =>
    rl.question(question, (ans) => {
      rl.close();
      resolve(ans.trim());
    })
  );
}

async function interactiveSelect() {
  console.log('\ndesign-ui-ux-library (upstream GitHub fetcher)');
  console.log('No third-party code is bundled. Repos are cloned under their own licenses.\n');
  console.log('  1) All repositories (26)');
  console.log('  2) Design, UI/UX & Brand Skills only (10)');
  console.log('  3) Animation, Motion, UI & Export only (16)');
  console.log('  4) Choose specific repositories by number');
  console.log('  5) Cancel\n');

  const choice = await ask('Select an option [1-5]: ');
  if (choice === '1') return REPOS;
  if (choice === '2') return REPOS.filter((r) => r.group === 'design-skills');
  if (choice === '3') return REPOS.filter((r) => r.group === 'animation');
  if (choice === '4') {
    console.log('');
    REPOS.forEach((r, idx) => {
      console.log(`  ${String(idx + 1).padStart(2)}) [${r.group}] ${r.id} — ${r.description}`);
    });
    console.log('');
    const raw = await ask('Enter numbers separated by commas (e.g. 1,4,11,26): ');
    const indices = raw
      .split(',')
      .map((s) => Number.parseInt(s.trim(), 10) - 1)
      .filter((n) => Number.isInteger(n) && n >= 0 && n < REPOS.length);
    return [...new Set(indices)].map((i) => REPOS[i]);
  }
  return [];
}

function removeGitDir(repoDir) {
  const gitDir = path.join(repoDir, '.git');
  if (fs.existsSync(gitDir)) {
    fs.rmSync(gitDir, { recursive: true, force: true });
  }
}

function installRepos(selected, opts) {
  ensureGit();
  fs.mkdirSync(opts.dir, { recursive: true });

  console.log(`\nTarget directory: ${opts.dir}`);
  console.log(`Repositories to fetch: ${selected.length}`);
  console.log('Notice: Each repo is cloned directly from its upstream GitHub URL under its own license.\n');

  let cloned = 0;
  let skipped = 0;
  let failed = 0;

  for (const repo of selected) {
    const dest = path.join(opts.dir, repo.folder);
    if (fs.existsSync(dest)) {
      console.log(`[SKIP] ${repo.folder} (already exists)`);
      skipped++;
      continue;
    }

    fs.mkdirSync(path.dirname(dest), { recursive: true });
    console.log(`[CLONE] ${repo.url} -> ${repo.folder}`);
    const res = spawnSync('git', ['clone', '--depth', '1', repo.url, dest], {
      stdio: 'inherit',
    });

    if (res.status === 0) {
      if (!opts.keepGit) {
        removeGitDir(dest);
      }
      cloned++;
    } else {
      console.error(`[FAIL] ${repo.id} (${repo.url})`);
      failed++;
    }
  }

  if (opts.copyAgents) {
    const srcAgents = path.join(PKG_ROOT, 'AGENTS.md');
    const destAgents = path.join(opts.dir, 'AGENTS.md');
    if (fs.existsSync(srcAgents) && !fs.existsSync(destAgents)) {
      fs.copyFileSync(srcAgents, destAgents);
      console.log('\n[COPY] AGENTS.md');
    }
  }

  console.log(`\nDone: cloned=${cloned}, skipped=${skipped}, failed=${failed}`);
  if (failed > 0) process.exitCode = 1;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    printHelp();
    return;
  }

  if (opts.list) {
    printList();
    return;
  }

  let selected = [];
  if (opts.all) {
    selected = REPOS;
  } else if (opts.design || opts.animation) {
    selected = REPOS.filter(
      (r) =>
        (opts.design && r.group === 'design-skills') ||
        (opts.animation && r.group === 'animation')
    );
  } else if (opts.only) {
    const unknown = opts.only.filter((id) => !REPOS.some((r) => r.id === id));
    if (unknown.length > 0) {
      console.error(`Unknown repo slug(s): ${unknown.join(', ')}`);
      console.error('Run with --list to see valid slugs.');
      process.exit(1);
    }
    selected = REPOS.filter((r) => opts.only.includes(r.id));
  } else {
    selected = await interactiveSelect();
  }

  if (selected.length === 0) {
    console.log('Nothing selected. Exiting.');
    return;
  }

  installRepos(selected, opts);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
