# git switch

切换分支。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

::: info 版本要求
`git switch` 在 Git 2.23 版本引入，是 `git checkout` 切换分支功能的替代命令。
:::

## 概述

`git switch` 专门用于切换分支，相比 `git checkout` 更加简洁明确，不会与恢复文件功能混淆。

## 语法

```bash
git switch <branch>
git switch -c <new-branch> [<start-point>]
git switch --detach [<commit>]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-c`, `--create` | 创建并切换到新分支 |
| `-C` | 创建或重置分支并切换 |
| `-d`, `--detach` | 分离 HEAD 到指定提交 |
| `-t`, `--track` | 设置上游跟踪分支 |
| `--no-track` | 不设置上游跟踪 |
| `-f`, `--force` | 强制切换（丢弃本地更改） |
| `--discard-changes` | 同 `-f` |
| `-m`, `--merge` | 切换时合并本地更改 |
| `--orphan <branch>` | 创建孤立分支 |
| `--guess` | 猜测远程分支（默认） |
| `--no-guess` | 不猜测远程分支 |

## 示例

### 切换到已存在的分支

```bash
git switch main
git switch develop
```

### 切换到上一个分支

```bash
git switch -
```

### 创建并切换到新分支

```bash
# 基于当前位置创建
git switch -c feature/new-feature

# 基于特定提交创建
git switch -c bugfix/issue-123 abc1234

# 基于特定分支创建
git switch -c feature/copy develop
```

### 创建或重置分支

如果分支已存在则重置到指定位置：

```bash
git switch -C feature/reset origin/main
```

### 跟踪远程分支

```bash
# 创建跟踪远程分支的本地分支
git switch -c local-branch --track origin/remote-branch

# 简写：如果本地不存在但远程有同名分支
git switch feature-branch
```

::: tip 自动猜测
默认情况下，如果本地没有 `feature-branch` 但远程有 `origin/feature-branch`，Git 会自动创建跟踪分支。使用 `--no-guess` 禁用此行为。
:::

### 强制切换

丢弃未提交的更改：

```bash
git switch -f main
git switch --force main
git switch --discard-changes main
```

::: danger 警告
强制切换会丢弃所有未提交的更改，此操作不可逆！
:::

### 切换时合并更改

保留未提交的更改并尝试合并到目标分支：

```bash
git switch -m other-branch
git switch --merge other-branch
```

### 分离 HEAD

检出特定提交但不在分支上：

```bash
# 检出特定提交
git switch --detach abc1234

# 检出标签
git switch --detach v1.0.0
```

### 创建孤立分支

创建没有提交历史的新分支：

```bash
git switch --orphan new-branch
```

常用于创建 `gh-pages` 分支等场景。

## switch vs checkout

| 功能 | switch | checkout |
| --- | --- | --- |
| 切换分支 | `git switch branch` | `git checkout branch` |
| 创建并切换 | `git switch -c branch` | `git checkout -b branch` |
| 分离 HEAD | `git switch --detach commit` | `git checkout commit` |
| 跟踪远程分支 | `git switch -c b --track origin/b` | `git checkout -b b origin/b` |
| 恢复文件 | ❌ 不支持 | ✅ 支持 |

`switch` 的优势：
- 职责单一，只用于切换分支
- 更安全，不会意外覆盖文件
- 选项更直观（`-c` vs `-b`）

## 常见问题

### Q: 提示分支不存在怎么办？

```bash
# 查看所有分支
git branch -a

# 获取远程更新
git fetch origin

# 再次尝试切换
git switch feature-branch
```

### Q: 有未提交更改无法切换？

选项：

1. **暂存更改**：
   ```bash
   git stash
   git switch other-branch
   git stash pop
   ```

2. **提交更改**：
   ```bash
   git commit -am "WIP: 保存进度"
   git switch other-branch
   ```

3. **丢弃更改**：
   ```bash
   git switch -f other-branch
   ```

### Q: 如何基于远程分支创建本地分支？

```bash
# 方法一：自动猜测
git switch feature-branch

# 方法二：明确指定
git switch -c feature-branch origin/feature-branch
```

### Q: switch 命令不存在？

检查 Git 版本：

```bash
git --version
```

如果版本低于 2.23，请升级 Git 或使用 `git checkout`。

## 相关命令

- [git checkout](/commands/branch/checkout) - 切换分支或恢复文件
- [git branch](/commands/branch/branch) - 分支管理
- [git restore](/commands/undo/restore) - 恢复文件
- [git stash](/commands/advanced/stash) - 暂存更改
