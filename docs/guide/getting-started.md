# 快速开始

欢迎使用 Git 命令大全！本文档提供完整的 Git 命令参考，支持 Mac、Windows、Linux 三大平台。

## 关于本文档

本文档将 Git 命令分为以下几类：

- **基础命令**：日常使用最频繁的命令，如 `init`、`clone`、`add`、`commit` 等
- **分支命令**：分支管理相关，如 `branch`、`checkout`、`merge`、`rebase` 等
- **远程命令**：远程仓库操作，如 `remote`、`fetch`、`pull`、`push` 等
- **撤销命令**：撤销和恢复操作，如 `reset`、`revert`、`restore`、`clean` 等
- **高级命令**：高级功能，如 `stash`、`tag`、`cherry-pick`、`bisect` 等
- **配置命令**：Git 配置相关，如 `config`、`alias` 等

## 如何使用

### 搜索功能

点击页面顶部的搜索框（或按 `Ctrl+K` / `Cmd+K`），输入命令名称或关键词即可快速定位。

搜索支持：
- 命令名称：如 `commit`、`branch`
- 选项参数：如 `--force`、`-m`
- 功能描述：如 "合并分支"、"撤销提交"

### 平台兼容性

每个命令页面都会标注三大平台的兼容性：

::: tip 平台兼容性图标说明
- ✅ 完全支持
- ⚠️ 部分支持或有差异
- ❌ 不支持
:::

### 参与贡献

发现文档有误或想补充内容？点击每个页面底部的 **"在 GitHub 上编辑此页"** 链接即可提交修改建议。

## 前置条件

在开始使用本文档前，请确保已安装 Git：

::: code-group

```bash [Mac]
# 使用 Homebrew 安装
brew install git

# 或下载官方安装包
# https://git-scm.com/download/mac
```

```powershell [Windows]
# 使用 winget 安装
winget install Git.Git

# 或使用 Chocolatey
choco install git

# 或下载官方安装包
# https://git-scm.com/download/win
```

```bash [Linux]
# Debian/Ubuntu
sudo apt install git

# Fedora
sudo dnf install git

# Arch
sudo pacman -S git
```

:::

验证安装：

```bash
git --version
```

## 初始配置

安装完成后，建议进行以下基本配置：

```bash
# 设置用户名
git config --global user.name "Your Name"

# 设置邮箱
git config --global user.email "your.email@example.com"

# 设置默认分支名称为 main
git config --global init.defaultBranch main

# 查看当前配置
git config --list
```

详细的配置选项请参考 [git config](/commands/config/config) 命令。

## 下一步

- 了解 [Git 安装详情](/guide/installation)
- 从 [git init](/commands/basic/init) 开始学习基础命令
- 查看 [git config](/commands/config/config) 进行个性化配置
