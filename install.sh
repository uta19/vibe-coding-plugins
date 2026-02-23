#!/usr/bin/env bash
#
# 小白代码外挂 - 一键安装脚本
# 用法：在你的项目根目录运行
#   bash <(curl -fsSL https://raw.githubusercontent.com/uta19/vibe-coding-plugins/main/install.sh)
#

set -e

REPO_RAW="https://raw.githubusercontent.com/uta19/vibe-coding-plugins/main"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

CURSOR_RULES=(
  "code-simplifier.mdc"
  "code-review.mdc"
  "safe-refactor.mdc"
  "teaching-mode.mdc"
  "git-helper.mdc"
)

TEMPLATES=(
  "01_PROJECT_CONTEXT.md"
  "02_DEBUG_HELPER.md"
  "03_CODE_REVIEW.md"
  "04_LEARNING_MODE.md"
  "05_PRD_TO_CODE.md"
  "06_SAFE_REFACTOR.md"
  "07_GIT_HELPER.md"
  "08_CODE_SIMPLIFIER.md"
)

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}   小白代码外挂 - 安装工具${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

install_cursor_rules() {
  echo -e "${YELLOW}→ 安装 Cursor Rules 到 .cursor/rules/ ...${NC}"
  mkdir -p .cursor/rules
  for file in "${CURSOR_RULES[@]}"; do
    curl -fsSL "${REPO_RAW}/cursor-rules/${file}" -o ".cursor/rules/${file}"
    echo -e "  ${GREEN}✓${NC} ${file}"
  done
  echo ""
}

install_templates() {
  echo -e "${YELLOW}→ 安装外挂模板到 vibe-coding/ ...${NC}"
  mkdir -p vibe-coding
  for file in "${TEMPLATES[@]}"; do
    curl -fsSL "${REPO_RAW}/${file}" -o "vibe-coding/${file}"
    echo -e "  ${GREEN}✓${NC} ${file}"
  done
  echo ""
}

echo "请选择安装内容："
echo ""
echo "  1) 只装 Cursor Rules（推荐，自动生效）"
echo "  2) 只装外挂模板（.md 文件）"
echo "  3) 全部安装"
echo ""
read -r -p "请输入选项 [1/2/3]（默认 3）: " choice
choice=${choice:-3}

echo ""

case "$choice" in
  1)
    install_cursor_rules
    ;;
  2)
    install_templates
    ;;
  3)
    install_cursor_rules
    install_templates
    ;;
  *)
    echo "无效选项，退出"
    exit 1
    ;;
esac

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}   安装完成！${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

if [[ "$choice" == "1" || "$choice" == "3" ]]; then
  echo -e "  Cursor Rules 已安装到 ${BLUE}.cursor/rules/${NC}"
  echo "  → Cursor 会在匹配场景下自动应用这些规则"
  echo ""
fi

if [[ "$choice" == "2" || "$choice" == "3" ]]; then
  echo -e "  外挂模板已安装到 ${BLUE}vibe-coding/${NC}"
  echo "  → 在 Cursor 中用 @vibe-coding/01_PROJECT_CONTEXT.md 引用"
  echo "  → 或拖进任何 AI 对话框使用"
  echo ""
fi

echo "  GitHub: https://github.com/uta19/vibe-coding-plugins"
echo ""
