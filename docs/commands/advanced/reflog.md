# git reflog

查看 Git 引用的操作历史，用于恢复被删除的分支或提交。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git reflog` 命令用于查看 Git 引用（如分支、HEAD）的操作历史，包括提交、 checkout、reset 等操作。它记录了本地仓库中所有引用的移动历史，即使提交被删除或分支被删除，仍然可以通过 reflog 找到它们。

## 语法

```bash
git reflog [<subcommand>] [<options>] [<ref>]
```

## 常用子命令和选项

| 子命令/选项 | 说明 |
| --- | --- |
| `show` | 显示引用日志（默认行为） |
| `delete` | 删除指定的引用日志条目 |
| `expire` | 过期引用日志条目 |
| `--all` | 显示所有引用的日志 |
| `--date=<format>` | 自定义日期格式 |
| `--pretty=<format>` | 自定义输出格式 |
| `--oneline` | 简洁格式显示 |
| `-n <n>, --max-count=<n>` | 限制显示的条目数 |
| `<ref>` | 指定要查看的引用（如 HEAD、分支名） |

## 示例

### 基本用法

#### 查看 HEAD 引用日志

::: code-group

```bash [Mac/Linux]
# 查看 HEAD 的引用日志
git reflog

# 查看最近 10 条引用日志
git reflog -n 10

# 查看所有引用的日志
git reflog --all
```

```powershell [Windows]
# 查看 HEAD 的引用日志
git reflog

# 查看最近 10 条引用日志
git reflog -n 10

# 查看所有引用的日志
git reflog --all
```

:::

输出示例：
```
1a2b3c4 (HEAD -> main) HEAD@{0}: commit: 实现用户认证功能
5d6e7f8 HEAD@{1}: reset: moving to HEAD~1
9g0h1i2 HEAD@{2}: commit: 添加登录页面
3j4k5l6 HEAD@{3}: checkout: moving from feature-branch to main
7m8n9o0 HEAD@{4}: commit: 修复 API 错误
```

#### 查看特定分支的引用日志

```bash
# 查看特定分支的引用日志
git reflog show feature-branch

# 查看远程分支的引用日志
git reflog show origin/main
```

### 高级用法

#### 恢复被删除的分支

```bash
# 1. 查看引用日志，找到被删除分支的最后一次提交
git reflog

# 2. 根据引用日志中的信息，恢复分支
git branch feature-branch HEAD@{5}

# 3. 验证分支已恢复
git branch
```

#### 恢复被 reset --hard 丢弃的提交

```bash
# 1. 查看引用日志，找到被丢弃的提交
git reflog

# 2. 恢复到被丢弃的提交
git reset --hard HEAD@{1}

# 3. 或者创建新分支指向被丢弃的提交
git checkout -b recovered-commits HEAD@{1}
```

#### 查看详细的引用日志信息

```bash
# 查看详细的引用日志信息（包括提交信息）
git reflog --pretty=fuller

# 使用自定义日期格式
git reflog --date=iso

# 简洁格式显示
git reflog --oneline
```

#### 过期引用日志

```bash
# 过期 30 天前的引用日志
git reflog expire --expire=30.days.ago

# 过期所有引用日志
git reflog expire --expire=all

# 过期特定引用的日志
git reflog expire --expire=30.days.ago refs/heads/main
```

## reflog 的工作原理

1. **记录操作**：Git 每次修改引用（如分支移动、HEAD 变更）时，都会在 reflog 中添加一条记录
2. **本地存储**：reflog 只存储在本地仓库，不会推送到远程仓库
3. **自动过期**：默认情况下，reflog 条目会在 90 天后自动过期
4. **恢复能力**：即使提交被删除，仍然可以通过 reflog 找到并恢复它们

## 常见问题

### Q: reflog 和 log 有什么区别？

- `git reflog`：记录本地引用的所有操作历史，包括被删除的提交
- `git log`：显示分支的提交历史，只包括未被删除的提交

### Q: 如何找到被删除的提交？

```bash
# 查看所有引用日志，找到被删除的提交
git reflog --all

# 找到提交后，恢复它
git cherry-pick <commit-hash>

# 或者创建新分支指向它
git checkout -b recovered <commit-hash>
```

### Q: reflog 会占用很多空间吗？

默认情况下，reflog 条目会在 90 天后自动过期，不会占用太多空间。如果需要，可以手动过期旧的 reflog 条目：

```bash
git reflog expire --expire=1.month.ago
```

### Q: 如何查看远程分支的操作历史？

```bash
# 查看远程分支的引用日志
git reflog show origin/main

# 查看所有远程分支的引用日志
git reflog --all | grep origin
```

### Q: reflog 可以恢复被 git clean 删除的文件吗？

不能。`git reflog` 只能恢复 Git 跟踪的提交和分支，不能恢复被 `git clean` 删除的未跟踪文件。

## 相关命令

- [git log](/commands/basic/log) - 查看提交历史
- [git reset](/commands/undo/reset) - 重置分支状态
- [git checkout](/commands/branch/checkout) - 切换分支或恢复文件
- [git branch](/commands/branch/branch) - 管理分支