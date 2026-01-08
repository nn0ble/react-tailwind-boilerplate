#!/usr/bin/env node

/**
 * Update Script for React + Vite + Tailwind Boilerplate
 * 
 * This script updates all core dependencies to their latest versions.
 * Run with: npm run update-deps
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const CORE_PACKAGES = [
  'vite',
  '@vitejs/plugin-react',
  'tailwindcss',
  '@tailwindcss/vite',
  'react',
  'react-dom'
];

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function run(command, options = {}) {
  try {
    return execSync(command, { 
      encoding: 'utf-8', 
      stdio: options.silent ? 'pipe' : 'inherit',
      ...options 
    });
  } catch (error) {
    if (!options.ignoreError) {
      throw error;
    }
    return null;
  }
}

function getInstalledVersion(pkg) {
  try {
    const output = run(`npm list ${pkg} --depth=0 --json`, { silent: true });
    const data = JSON.parse(output);
    return data.dependencies?.[pkg]?.version || null;
  } catch {
    return null;
  }
}

function getLatestVersion(pkg) {
  try {
    const output = run(`npm view ${pkg} version`, { silent: true });
    return output.trim();
  } catch {
    return null;
  }
}

async function main() {
  log('\n🚀 React + Vite + Tailwind Update Script\n', 'cyan');
  log('=' .repeat(50), 'cyan');

  // Read package.json
  const pkgPath = path.join(process.cwd(), 'package.json');
  if (!fs.existsSync(pkgPath)) {
    log('❌ package.json not found. Run this from your project root.', 'red');
    process.exit(1);
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
  
  log('\n📦 Checking for updates...\n', 'blue');

  const updates = [];
  
  for (const pkgName of CORE_PACKAGES) {
    const installed = getInstalledVersion(pkgName);
    const latest = getLatestVersion(pkgName);
    
    if (!installed) {
      log(`  ⚠️  ${pkgName}: Not installed`, 'yellow');
      continue;
    }

    if (!latest) {
      log(`  ⚠️  ${pkgName}: Could not fetch latest version`, 'yellow');
      continue;
    }

    if (installed !== latest) {
      log(`  📦 ${pkgName}: ${installed} → ${latest}`, 'yellow');
      updates.push(pkgName);
    } else {
      log(`  ✅ ${pkgName}: ${installed} (up to date)`, 'green');
    }
  }

  if (updates.length === 0) {
    log('\n✨ All core packages are up to date!\n', 'green');
    return;
  }

  log(`\n🔄 Updating ${updates.length} package(s)...\n`, 'blue');

  // Determine which packages are dev dependencies
  const devDeps = Object.keys(pkg.devDependencies || {});
  
  const prodUpdates = updates.filter(p => !devDeps.includes(p));
  const devUpdates = updates.filter(p => devDeps.includes(p));

  if (prodUpdates.length > 0) {
    const cmd = `npm install ${prodUpdates.map(p => `${p}@latest`).join(' ')}`;
    log(`Running: ${cmd}\n`, 'cyan');
    run(cmd);
  }

  if (devUpdates.length > 0) {
    const cmd = `npm install -D ${devUpdates.map(p => `${p}@latest`).join(' ')}`;
    log(`Running: ${cmd}\n`, 'cyan');
    run(cmd);
  }

  log('\n✅ Update complete!\n', 'green');
  
  // Show final versions
  log('📋 Updated versions:', 'blue');
  for (const pkgName of updates) {
    const version = getInstalledVersion(pkgName);
    log(`  • ${pkgName}: ${version}`, 'green');
  }

  log('\n💡 Tip: Run "npm run dev" to test your updated project.\n', 'cyan');
}

main().catch(err => {
  log(`\n❌ Error: ${err.message}\n`, 'red');
  process.exit(1);
});
