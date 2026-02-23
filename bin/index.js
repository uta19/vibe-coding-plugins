#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const PKG_ROOT = path.join(__dirname, '..');
const CWD = process.cwd();

const GREEN = '\x1b[32m';
const YELLOW = '\x1b[33m';
const BLUE = '\x1b[34m';
const BOLD = '\x1b[1m';
const RESET = '\x1b[0m';

const CURSOR_RULES = [
  'code-simplifier.mdc',
  'code-review.mdc',
  'safe-refactor.mdc',
  'teaching-mode.mdc',
  'git-helper.mdc',
];

const TEMPLATES = [
  '01_PROJECT_CONTEXT.md',
  '02_DEBUG_HELPER.md',
  '03_CODE_REVIEW.md',
  '04_LEARNING_MODE.md',
  '05_PRD_TO_CODE.md',
  '06_SAFE_REFACTOR.md',
  '07_GIT_HELPER.md',
  '08_CODE_SIMPLIFIER.md',
];

function copyFile(src, dest) {
  const dir = path.dirname(dest);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.copyFileSync(src, dest);
}

function installCursorRules() {
  const destDir = path.join(CWD, '.cursor', 'rules');
  console.log(`\n${YELLOW}→ 安装 Cursor Rules 到 .cursor/rules/ ...${RESET}`);

  for (const file of CURSOR_RULES) {
    const src = path.join(PKG_ROOT, 'cursor-rules', file);
    const dest = path.join(destDir, file);
    copyFile(src, dest);
    console.log(`  ${GREEN}✓${RESET} ${file}`);
  }
}

function installTemplates() {
  const destDir = path.join(CWD, 'vibe-coding');
  console.log(`\n${YELLOW}→ 安装外挂模板到 vibe-coding/ ...${RESET}`);

  for (const file of TEMPLATES) {
    const src = path.join(PKG_ROOT, file);
    const dest = path.join(destDir, file);
    copyFile(src, dest);
    console.log(`  ${GREEN}✓${RESET} ${file}`);
  }
}

function showResult(choice) {
  console.log('');
  console.log(`${GREEN}========================================${RESET}`);
  console.log(`${GREEN}   安装完成！${RESET}`);
  console.log(`${GREEN}========================================${RESET}`);
  console.log('');

  if (choice === '1' || choice === '3') {
    console.log(`  Cursor Rules 已安装到 ${BLUE}.cursor/rules/${RESET}`);
    console.log('  → Cursor 会在匹配场景下自动应用这些规则');
    console.log('');
  }
  if (choice === '2' || choice === '3') {
    console.log(`  外挂模板已安装到 ${BLUE}vibe-coding/${RESET}`);
    console.log('  → 在 Cursor 中用 @vibe-coding/01_PROJECT_CONTEXT.md 引用');
    console.log('  → 或拖进任何 AI 对话框使用');
    console.log('');
  }

  console.log('  GitHub: https://github.com/uta19/vibe-coding-plugins');
  console.log('');
}

async function ask(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function main() {
  console.log('');
  console.log(`${BLUE}========================================${RESET}`);
  console.log(`${BLUE}   ${BOLD}小白代码外挂${RESET}${BLUE} - 安装工具${RESET}`);
  console.log(`${BLUE}========================================${RESET}`);
  console.log('');
  console.log('请选择安装内容：');
  console.log('');
  console.log('  1) 只装 Cursor Rules（推荐，自动生效）');
  console.log('  2) 只装外挂模板（.md 文件）');
  console.log('  3) 全部安装');
  console.log('');

  const choice = (await ask('请输入选项 [1/2/3]（默认 3）: ')) || '3';

  switch (choice) {
    case '1':
      installCursorRules();
      break;
    case '2':
      installTemplates();
      break;
    case '3':
      installCursorRules();
      installTemplates();
      break;
    default:
      console.log('无效选项，退出');
      process.exit(1);
  }

  showResult(choice);
}

main().catch((err) => {
  console.error('安装出错:', err.message);
  process.exit(1);
});
