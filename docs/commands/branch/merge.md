# git merge

合并分支。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git merge` 命令将一个或多个分支的历史合并到当前分支。这是 Git 中整合不同分支工作的主要方式之一。

## 语法

```bash
git merge [options] <branch>...
git merge --abort
git merge --continue
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--no-ff` | 禁用快进合并，总是创建合并提交 |
| `--ff-only` | 只允许快进合并 |
| `--squash` | 压缩合并，不创建合并提交 |
| `-m <message>` | 指定合并提交信息 |
| `--no-commit` | 合并但不自动提交 |
| `--abort` | 中止合并，恢复到合并前状态 |
| `--continue` | 解决冲突后继续合并 |
| `-s <strategy>` | 指定合并策略 |
| `-X <option>` | 传递给合并策略的选项 |
| `--no-edit` | 使用默认合并信息，不打开编辑器 |
| `-v`, `--verbose` | 显示详细信息 |

## 示例

### 基本合并

```bash
# 切换到目标分支
git switch main

# 合并 feature 分支
git merge feature/login
```

### 快进合并 (Fast-forward)

当目标分支是源分支的直接祖先时，Git 会执行快进合并：

```
合并前:
main:    A---B
              \
feature:       C---D

快进合并后:
main:    A---B---C---D
```

```bash
git switch main
git merge feature
# Fast-forward
```

### 禁用快进合并

总是创建合并提交，保留分支历史：

```bash
git merge --no-ff feature/login
```

```
合并前:
main:    A---B
              \
feature:       C---D

--no-ff 合并后:
main:    A---B-------E (merge commit)
              \     /
feature:       C---D
```

::: tip 推荐使用 --no-ff
在合并功能分支时，使用 `--no-ff` 可以保留清晰的分支历史，方便追踪功能开发过程。
:::

### 只允许快进合并

如果不能快进则中止：

```bash
git merge --ff-only feature
```

### 压缩合并

将所有提交压缩为一个更改集（不创建合并提交）：

```bash
git merge --squash feature/login
git commit -m "feat: 添加登录功能"
```

::: warning 注意
`--squash` 不会创建真正的合并关系，分支历史不会显示合并。
:::

### 指定合并信息

```bash
git merge feature -m "合并登录功能分支"
```

### 合并但不提交

```bash
git merge --no-commit feature
# 检查合并结果
git status
git diff --staged
# 确认无误后提交
git commit
```

## 合并冲突

当同一文件的同一位置被不同分支修改时，会产生冲突：

```bash
git merge feature
# Auto-merging src/main.js
# CONFLICT (content): Merge conflict in src/main.js
# Automatic merge failed; fix conflicts and then commit the result.
```

### 查看冲突文件

```bash
git status
# Unmerged paths:
#   both modified:   src/main.js
```

### 冲突标记

```javascript
<<<<<<< HEAD
// 当前分支的代码
const name = "main";
=======
// 合并分支的代码
const name = "feature";
>>>>>>> feature
```

### 解决冲突

1. 编辑冲突文件，选择保留哪些更改
2. 删除冲突标记
3. 添加到暂存区并提交

```bash
# 编辑文件解决冲突
vim src/main.js

# 标记为已解决
git add src/main.js

# 完成合并
git commit
# 或
git merge --continue
```

### 使用工具解决冲突

```bash
# 使用配置的合并工具
git mergetool

# 使用特定工具
git mergetool --tool=vimdiff
```

### 中止合并

放弃合并，恢复到合并前状态：

```bash
git merge --abort
```

## 合并策略

### recursive（默认）

适用于两个分支的合并：

```bash
git merge -s recursive feature
```

策略选项：

```bash
# 冲突时优先使用当前分支
git merge -X ours feature

# 冲突时优先使用合并分支
git merge -X theirs feature

# 忽略空白变化
git merge -X ignore-space-change feature
```

### ours

完全使用当前分支，忽略合并分支的更改：

```bash
git merge -s ours feature
```

::: warning 注意
`-s ours` 和 `-X ours` 不同：
- `-s ours`：完全忽略另一分支的内容
- `-X ours`：只在冲突时使用当前分支的内容
:::

### octopus

合并多个分支（用于发布分支）：

```bash
git merge feature1 feature2 feature3
```

## 常见场景

### 合并远程分支

```bash
git fetch origin
git merge origin/main
```

### 合并主分支到功能分支

保持功能分支与主分支同步：

```bash
git switch feature/login
git merge main
```

### 完成功能开发

```bash
git switch main
git merge --no-ff feature/login
git branch -d feature/login
```

## 常见问题

### Q: merge 和 rebase 有什么区别？

| 特性 | merge | rebase |
| --- | --- | --- |
| 历史 | 保留完整的合并历史 | 线性历史 |
| 合并提交 | 创建合并提交 | 不创建 |
| 冲突处理 | 一次性处理 | 逐个提交处理 |
| 适用场景 | 公共分支 | 个人功能分支 |

### Q: 如何撤销合并？

如果尚未推送：

```bash
git reset --hard HEAD~1
```

如果已推送：

```bash
git revert -m 1 <merge-commit>
```

### Q: 如何查看合并历史？

```bash
git log --merges
git log --graph --oneline
```

### Q: 合并时提示 "Already up to date"？

说明当前分支已包含目标分支的所有更改，无需合并。

## 相关命令

- [git rebase](/commands/branch/rebase) - 变基
- [git branch](/commands/branch/branch) - 分支管理
- [git pull](/commands/remote/pull) - 拉取并合并
- [git cherry-pick](/commands/advanced/cherry-pick) - 挑选提交
