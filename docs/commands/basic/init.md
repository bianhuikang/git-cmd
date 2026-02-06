# git init

初始化一个新的 Git 仓库。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git init` 命令用于在当前目录创建一个新的 Git 仓库，或者重新初始化一个已存在的仓库。执行后会创建一个 `.git` 子目录，包含所有必要的仓库文件。

## 语法

```bash
git init [<directory>] [options]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `<directory>` | 指定要初始化的目录路径。省略则在当前目录初始化 |
| `--bare` | 创建裸仓库（无工作目录，通常用于服务器） |
| `--template=<template_directory>` | 指定模板目录 |
| `--initial-branch=<branch-name>` | 指定初始分支名称（Git 2.28+） |
| `-b <branch-name>` | `--initial-branch` 的简写形式 |
| `--shared[=<permissions>]` | 指定仓库的共享权限 |
| `-q, --quiet` | 只输出错误和警告信息 |

## 示例

### 基本用法

在当前目录初始化仓库：

::: code-group

```bash [Mac/Linux]
# 进入项目目录
cd ~/projects/my-project

# 初始化仓库
git init
```

```powershell [Windows]
# 进入项目目录
cd C:\projects\my-project

# 初始化仓库
git init
```

:::

输出：

```
Initialized empty Git repository in /home/user/projects/my-project/.git/
```

### 指定目录初始化

创建新目录并同时初始化：

```bash
git init my-new-project
```

等同于：

```bash
mkdir my-new-project
cd my-new-project
git init
```

### 指定初始分支名称

使用 `main` 作为默认分支名称（而非 `master`）：

```bash
git init --initial-branch=main

# 或简写
git init -b main
```

::: tip 全局设置默认分支名
可通过配置永久修改默认分支名：
```bash
git config --global init.defaultBranch main
```
:::

### 创建裸仓库

裸仓库没有工作目录，通常用于服务器端的共享仓库：

```bash
git init --bare my-project.git
```

裸仓库与普通仓库的区别：

| 特性 | 普通仓库 | 裸仓库 |
| --- | --- | --- |
| 工作目录 | 有 | 无 |
| `.git` 目录 | 在项目根目录下 | 直接在根目录 |
| 用途 | 本地开发 | 远程共享 |
| 能否直接编辑文件 | 能 | 不能 |

### 重新初始化仓库

对已存在的仓库执行 `git init` 是安全的，不会覆盖已有内容：

```bash
git init
# Reinitialized existing Git repository in /path/to/repo/.git/
```

这常用于：
- 添加新的模板文件
- 修改仓库配置

### 使用模板初始化

指定模板目录，可以预设 hooks 和配置：

```bash
git init --template=/path/to/template my-project
```

模板目录结构示例：

```
template/
├── hooks/
│   ├── pre-commit
│   └── commit-msg
├── info/
│   └── exclude
└── description
```

## .git 目录结构

初始化后的 `.git` 目录包含：

```
.git/
├── HEAD              # 指向当前分支
├── config            # 仓库配置文件
├── description       # 仓库描述（GitWeb 使用）
├── hooks/            # Git 钩子脚本
├── info/             # 排除文件等信息
├── objects/          # 对象存储
└── refs/             # 引用（分支、标签）
```

## 常见问题

### Q: 如何取消 git init？

直接删除 `.git` 目录即可：

::: code-group

```bash [Mac/Linux]
rm -rf .git
```

```powershell [Windows]
Remove-Item -Recurse -Force .git
```

:::

::: warning 注意
删除 `.git` 目录会丢失所有版本历史记录，操作前请确认备份。
:::

### Q: init 和 clone 有什么区别？

- `git init`：创建一个全新的空仓库
- `git clone`：复制一个已存在的远程仓库

### Q: 如何将 init 的仓库关联到远程？

```bash
git init
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

## 相关命令

- [git clone](/commands/basic/clone) - 克隆远程仓库
- [git config](/commands/config/config) - 配置 Git
- [git remote](/commands/remote/remote) - 管理远程仓库
