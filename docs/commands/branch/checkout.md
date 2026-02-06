# git checkout

切换分支或恢复工作区文件。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git checkout` 是一个多功能命令，主要用于：
- 切换分支
- 创建并切换到新分支
- 恢复工作区文件
- 检出特定提交

::: tip Git 2.23+ 推荐
从 Git 2.23 开始，推荐使用：
- `git switch` 切换分支
- `git restore` 恢复文件

这样职责更清晰，减少误操作。
:::

## 语法

```bash
git checkout [<branch>]
git checkout -b <new-branch> [<start-point>]
git checkout [<commit>] -- <pathspec>...
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-b <branch>` | 创建并切换到新分支 |
| `-B <branch>` | 创建或重置分支并切换 |
| `--orphan <branch>` | 创建孤立分支（无历史） |
| `-t`, `--track` | 设置上游跟踪分支 |
| `--detach` | 分离 HEAD |
| `-f`, `--force` | 强制切换（丢弃本地更改） |
| `-m`, `--merge` | 切换时合并本地更改 |
| `--conflict=<style>` | 指定冲突样式 |
| `-p`, `--patch` | 交互式选择要恢复的块 |

## 示例

### 切换分支

```bash
# 切换到已存在的分支
git checkout develop

# 切换到上一个分支
git checkout -
```

### 创建并切换分支

```bash
# 创建新分支并切换
git checkout -b feature/new-feature

# 基于特定提交创建分支
git checkout -b bugfix/issue-123 abc1234

# 基于远程分支创建本地分支
git checkout -b local-branch origin/remote-branch

# 简写：自动跟踪同名远程分支
git checkout --track origin/feature-branch
git checkout feature-branch  # 如果本地不存在但远程存在
```

### 强制切换分支

放弃本地未提交的更改：

```bash
git checkout -f main
git checkout --force main
```

::: danger 警告
`-f` 会丢弃未提交的更改，操作不可逆！
:::

### 恢复文件

```bash
# 从暂存区恢复文件（丢弃工作区更改）
git checkout -- file.txt

# 从特定提交恢复文件
git checkout abc1234 -- file.txt

# 从 HEAD 恢复文件
git checkout HEAD -- file.txt

# 恢复整个目录
git checkout -- src/

# 恢复所有文件
git checkout -- .
```

::: warning `--` 的作用
`--` 用于分隔选项和文件路径，避免歧义。如果有同名的分支和文件，这很重要：
```bash
git checkout -- main  # 恢复名为 main 的文件
git checkout main     # 切换到 main 分支
```
:::

### 交互式恢复

选择性恢复文件的部分更改：

```bash
git checkout -p file.txt
```

### 检出特定提交

```bash
# 检出特定提交（分离 HEAD）
git checkout abc1234

# 检出标签
git checkout v1.0.0
```

::: warning 分离 HEAD 状态
检出非分支引用会进入"分离 HEAD"状态。在此状态下的提交可能会丢失。
如需保留更改，应创建新分支：
```bash
git checkout -b new-branch
```
:::

### 创建孤立分支

创建没有历史的新分支（如 gh-pages）：

```bash
git checkout --orphan gh-pages
git rm -rf .
# 添加新文件并提交
```

### 处理切换时的冲突

当切换分支时有未提交的更改：

```bash
# 尝试合并更改到目标分支
git checkout -m other-branch

# 或者先暂存更改
git stash
git checkout other-branch
git stash pop
```

## 分离 HEAD 详解

当 HEAD 指向具体提交而非分支时，就是分离 HEAD 状态：

```bash
# 进入分离 HEAD
git checkout abc1234

# 状态提示
You are in 'detached HEAD' state...

# 查看当前状态
git status
# HEAD detached at abc1234
```

在分离 HEAD 状态下：
- 可以查看历史代码
- 可以进行临时实验
- 新提交不属于任何分支

退出分离 HEAD：

```bash
# 方法一：切换回分支
git checkout main

# 方法二：基于当前位置创建新分支
git checkout -b new-branch
```

## 与 switch/restore 对比

| 功能 | checkout | switch | restore |
| --- | --- | --- | --- |
| 切换分支 | `git checkout <branch>` | `git switch <branch>` | - |
| 创建并切换 | `git checkout -b <branch>` | `git switch -c <branch>` | - |
| 恢复文件 | `git checkout -- <file>` | - | `git restore <file>` |
| 从提交恢复 | `git checkout <commit> -- <file>` | - | `git restore -s <commit> <file>` |

## 常见问题

### Q: 切换分支提示有未提交的更改？

选项：

1. **提交更改**：
   ```bash
   git add .
   git commit -m "WIP"
   ```

2. **暂存更改**：
   ```bash
   git stash
   git checkout other-branch
   git stash pop  # 稍后恢复
   ```

3. **丢弃更改**：
   ```bash
   git checkout -f other-branch
   ```

### Q: 如何查看可以切换的分支？

```bash
git branch -a
```

### Q: checkout 和 reset 恢复文件有什么区别？

- `git checkout -- file`：从暂存区恢复到工作区
- `git reset HEAD file`：从 HEAD 恢复到暂存区

### Q: 如何切换到远程分支？

```bash
# 如果本地没有同名分支
git checkout feature-branch

# 或明确指定
git checkout -b feature-branch origin/feature-branch
```

## 相关命令

- [git switch](/commands/branch/switch) - 切换分支（推荐）
- [git restore](/commands/undo/restore) - 恢复文件（推荐）
- [git branch](/commands/branch/branch) - 分支管理
- [git stash](/commands/advanced/stash) - 暂存更改
