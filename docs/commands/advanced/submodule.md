# git submodule

管理 Git 仓库中的子模块，允许在一个仓库中包含另一个仓库。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git submodule` 命令用于管理 Git 仓库中的子模块，子模块是一个嵌套在主仓库中的独立 Git 仓库。这使得你可以在一个项目中引用另一个项目，保持代码的模块化和可重用性。

## 语法

```bash
git submodule [--quiet] add [-b <branch>] [-f|--force] [--name <name>] [--reference <repository>] [--] <repository> [<path>]
git submodule [--quiet] status [--cached] [--recursive] [<path>...]
git submodule [--quiet] init [--] [<path>...]
git submodule [--quiet] deinit [-f|--force] (--all|[--] <path>...)
git submodule [--quiet] update [--init] [--remote] [-N|--no-fetch] [-f|--force] [--rebase] [--reference <repository>] [--merge] [--recursive] [--] [<path>...]
git submodule [--quiet] set-branch (--default|--branch <branch>) [--] <path>
git submodule [--quiet] set-url [--] <path> <newurl>
git submodule [--quiet] summary [--cached|--files] [--summary-limit <n>] [commit] [--] [<path>...]
git submodule [--quiet] foreach [--recursive] <command>
git submodule [--quiet] sync [--recursive] [--] [<path>...]
git submodule [--quiet] absorbgitdirs [--] [<path>...]
```

## 常用子命令和选项

| 子命令/选项 | 说明 |
| --- | --- |
| `add` | 添加新的子模块 |
| `status` | 显示子模块状态 |
| `init` | 初始化子模块 |
| `deinit` | 解除初始化子模块 |
| `update` | 更新子模块 |
| `set-branch` | 设置子模块的分支 |
| `set-url` | 设置子模块的 URL |
| `summary` | 显示子模块摘要 |
| `foreach` | 在每个子模块中执行命令 |
| `sync` | 同步子模块的远程 URL |
| `absorbgitdirs` | 吸收子模块的 .git 目录 |
| `--recursive` | 递归处理子模块 |
| `--remote` | 从远程更新子模块 |
| `--init` | 在更新前初始化子模块 |
| `-b <branch>` | 指定子模块的分支 |
| `-f, --force` | 强制操作 |
| `--name <name>` | 指定子模块的名称 |
| `--reference <repository>` | 指定参考仓库 |

## 示例

### 基本用法

#### 添加子模块

::: code-group

```bash [Mac/Linux]
# 添加子模块到指定路径
git submodule add https://github.com/example/library.git libs/library

# 添加子模块并指定分支
git submodule add -b main https://github.com/example/library.git libs/library

# 添加子模块并指定名称
git submodule add --name library https://github.com/example/library.git libs/library
```

```powershell [Windows]
# 添加子模块到指定路径
git submodule add https://github.com/example/library.git libs/library

# 添加子模块并指定分支
git submodule add -b main https://github.com/example/library.git libs/library

# 添加子模块并指定名称
git submodule add --name library https://github.com/example/library.git libs/library
```

:::

#### 初始化子模块

```bash
# 初始化所有子模块
git submodule init

# 初始化指定子模块
git submodule init libs/library
```

#### 更新子模块

```bash
# 更新所有子模块到最新版本
git submodule update

# 初始化并更新所有子模块
git submodule update --init

# 递归初始化并更新所有子模块
git submodule update --init --recursive

# 从远程分支更新子模块
git submodule update --remote
```

#### 查看子模块状态

```bash
# 查看所有子模块状态
git submodule status

# 查看子模块的缓存状态
git submodule status --cached

# 递归查看子模块状态
git submodule status --recursive
```

### 高级用法

#### 克隆包含子模块的仓库

```bash
# 克隆仓库并初始化子模块
git clone --recurse-submodules https://github.com/example/project.git

# 或者先克隆仓库，再初始化子模块
git clone https://github.com/example/project.git
cd project
git submodule update --init --recursive
```

#### 在子模块中执行命令

```bash
# 在所有子模块中执行 git status
git submodule foreach 'git status'

# 在所有子模块中执行 git pull
git submodule foreach 'git pull origin main'

# 递归在所有子模块中执行命令
git submodule foreach --recursive 'git clean -df'
```

#### 更新子模块的远程 URL

```bash
# 查看当前子模块的远程 URL
git -C libs/library remote -v

# 更新子模块的远程 URL
git submodule set-url libs/library https://github.com/example/new-library.git

# 同步所有子模块的远程 URL
git submodule sync

# 递归同步子模块的远程 URL
git submodule sync --recursive
```

#### 设置子模块的分支

```bash
# 设置子模块的分支
git submodule set-branch --branch develop libs/library

# 查看子模块的分支设置
cat .gitmodules
```

#### 解除初始化子模块

```bash
# 解除初始化指定子模块
git submodule deinit libs/library

# 强制解除初始化子模块
git submodule deinit -f libs/library

# 解除初始化所有子模块
git submodule deinit --all
```

#### 删除子模块

```bash
# 1. 解除初始化子模块
git submodule deinit -f libs/library

# 2. 从 .git/modules 中删除子模块
git rm -f libs/library

# 3. 提交更改
git commit -m "Remove library submodule"
```

## 子模块的工作原理

1. **添加子模块**：Git 会在主仓库中创建一个 `.gitmodules` 文件，记录子模块的配置信息
2. **克隆子模块**：子模块的代码会被克隆到指定的路径，但会保持在独立的 Git 仓库中
3. **提交子模块**：主仓库会记录子模块的当前提交哈希，而不是子模块的完整代码
4. **更新子模块**：需要显式地更新子模块，因为主仓库只记录子模块的特定提交

## 常见问题

### Q: 如何更新子模块到最新版本？

```bash
# 方法 1：从远程更新子模块
git submodule update --remote

# 方法 2：进入子模块目录手动更新
cd libs/library
git pull origin main
cd ..
git add libs/library
git commit -m "Update library submodule"
```

### Q: 如何处理子模块的冲突？

1. 首先解决主仓库中的冲突
2. 然后进入子模块目录解决子模块中的冲突
3. 在子模块中提交冲突解决方案
4. 返回主仓库，更新子模块的引用

### Q: 子模块和子树有什么区别？

- **子模块**：保持独立的 Git 仓库，主仓库只记录子模块的提交哈希
- **子树**：将另一个仓库的代码合并到主仓库中，作为主仓库的一部分

### Q: 如何在克隆仓库时自动初始化子模块？

```bash
# 使用 --recurse-submodules 选项
git clone --recurse-submodules https://github.com/example/project.git
```

### Q: 如何查看子模块的更改？

```bash
# 查看子模块的更改摘要
git submodule summary

# 查看子模块的详细更改
git diff --submodule
```

## 相关命令

- [git clone](/commands/basic/clone) - 克隆仓库
- [git pull](/commands/remote/pull) - 拉取更新
- [git push](/commands/remote/push) - 推送更新
- [git status](/commands/basic/status) - 查看状态