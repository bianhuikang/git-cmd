# git worktree

管理多个工作树，允许在同一仓库的不同分支上同时工作。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git worktree` 命令用于管理多个工作树，每个工作树都是仓库的一个独立副本，可以在不同的分支上工作，而不需要多个仓库克隆。这使得你可以在同一时间处理多个特性或 bug 修复，而不需要在单个工作树中切换分支。

## 语法

```bash
git worktree add [-f] [--detach] [--checkout] [--lock [--reason <string>]] [-b <new-branch>] <path> [<commit-ish>]
git worktree list [--porcelain]
git worktree lock [--reason <string>] <worktree>
git worktree move <worktree> <new-path>
git worktree prune [-n] [-v] [--expire <expire>]
git worktree remove [-f] <worktree>
git worktree unlock <worktree>
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `add` | 添加新的工作树 |
| `list` | 列出所有工作树 |
| `lock` | 锁定工作树 |
| `move` | 移动工作树 |
| `prune` | 清理过期的工作树 |
| `remove` | 删除工作树 |
| `unlock` | 解锁工作树 |
| `-f, --force` | 强制操作 |
| `--detach` | 创建分离 HEAD 的工作树 |
| `--checkout` | 检出指定的提交或分支（默认） |
| `--lock` | 锁定工作树，防止被 prune |
| `--reason <string>` | 锁定工作树的原因 |
| `-b <new-branch>` | 在新工作树中创建新分支 |
| `<path>` | 工作树的路径 |
| `<commit-ish>` | 要检出的提交、分支或标签 |
| `<worktree>` | 工作树的路径或名称 |
| `--porcelain` | 以机器可读格式显示 |
| `-n, --dry-run` | 模拟 prune 操作 |
| `-v, --verbose` | 详细模式 |
| `--expire <expire>` | 设置过期时间 |

## 示例

### 基本用法

#### 添加新工作树

::: code-group

```bash [Mac/Linux]
# 添加新工作树，基于指定分支
git worktree add ../feature-branch feature-branch

# 添加新工作树并创建新分支
git worktree add -b new-feature ../new-feature

# 添加新工作树，基于指定提交
git worktree add ../fix-bug a1b2c3d

# 添加分离 HEAD 的工作树
git worktree add --detach ../detached HEAD
```

```powershell [Windows]
# 添加新工作树，基于指定分支
git worktree add ..\feature-branch feature-branch

# 添加新工作树并创建新分支
git worktree add -b new-feature ..\new-feature

# 添加新工作树，基于指定提交
git worktree add ..\fix-bug a1b2c3d

# 添加分离 HEAD 的工作树
git worktree add --detach ..\detached HEAD
```

:::

#### 列出所有工作树

```bash
# 列出所有工作树
git worktree list

# 以机器可读格式列出工作树
git worktree list --porcelain
```

输出示例：
```
/path/to/main-repo  (main)
/path/to/feature-branch  (feature-branch)
/path/to/fix-bug  (detached HEAD at a1b2c3d)
```

#### 移除工作树

::: code-group

```bash [Mac/Linux]
# 移除工作树
git worktree remove ../feature-branch

# 强制移除工作树
git worktree remove -f ../feature-branch
```

```powershell [Windows]
# 移除工作树
git worktree remove ..\feature-branch

# 强制移除工作树
git worktree remove -f ..\feature-branch
```

:::

### 高级用法

#### 移动工作树

```bash
# 移动工作树到新位置
git worktree move ../feature-branch ../new-feature-location
```

#### 锁定和解锁工作树

```bash
# 锁定工作树
git worktree lock ../feature-branch

# 锁定工作树并添加原因
git worktree lock --reason "正在开发中" ../feature-branch

# 解锁工作树
git worktree unlock ../feature-branch
```

#### 清理过期工作树

```bash
# 清理过期的工作树
git worktree prune

# 模拟清理操作
git worktree prune -n

# 详细模式清理
git worktree prune -v

# 设置过期时间
git worktree prune --expire=1.day.ago
```

#### 在多个工作树中工作

```bash
# 1. 添加多个工作树
git worktree add ../feature1 feature1
git worktree add ../feature2 feature2
git worktree add ../bugfix bugfix

# 2. 在不同工作树中并行工作
cd ../feature1
# 开发 feature1

cd ../feature2
# 开发 feature2

cd ../bugfix
# 修复 bug

# 3. 完成后移除工作树
cd ../main-repo
git worktree remove ../feature1
git worktree remove ../feature2
git worktree remove ../bugfix
```

## worktree 的工作原理

1. **共享仓库数据**：所有工作树共享同一个 Git 仓库的数据，包括对象数据库和引用
2. **独立工作目录**：每个工作树有自己独立的工作目录，可以在不同的分支上工作
3. **工作树管理**：Git 在 `.git/worktrees/` 目录中管理工作树的信息
4. **锁定机制**：可以锁定工作树，防止被意外清理
5. **自动清理**：过期的工作树会被 `git worktree prune` 命令清理

## 常见问题

### Q: worktree 和多个克隆有什么区别？

- **worktree**：共享同一个仓库的数据，节省磁盘空间，操作更快捷
- **多个克隆**：完全独立的仓库，不共享数据，磁盘空间占用大

### Q: 如何在工作树中创建新分支？

```bash
# 方法 1：在添加工作树时创建新分支
git worktree add -b new-branch ../new-branch

# 方法 2：在现有工作树中创建新分支
cd ../existing-worktree
git checkout -b new-branch
```

### Q: 工作树会自动同步吗？

是的，所有工作树共享同一个仓库的数据，所以当你在一个工作树中推送或拉取更改时，其他工作树也会看到这些更改。

### Q: 如何处理工作树中的冲突？

工作树中的冲突处理与普通仓库相同：
1. 解决冲突文件中的冲突
2. 使用 `git add` 标记冲突已解决
3. 提交更改

### Q: 工作树的限制是什么？

- 每个工作树必须有不同的路径
- 不能在工作树内部创建另一个工作树
- 工作树不能被重命名，需要使用 `git worktree move` 命令

## 相关命令

- [git branch](/commands/branch/branch) - 管理分支
- [git checkout](/commands/branch/checkout) - 切换分支
- [git switch](/commands/branch/switch) - 切换分支
- [git clone](/commands/basic/clone) - 克隆仓库