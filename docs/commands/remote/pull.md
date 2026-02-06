# git pull

拉取远程更新并合并到当前分支。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git pull` 是 `git fetch` + `git merge`（或 `git rebase`）的组合。它从远程仓库获取更新并自动合并到当前分支。

## 语法

```bash
git pull [options] [<remote>] [<refspec>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--rebase` | 使用 rebase 而非 merge |
| `--no-rebase` | 使用 merge（默认） |
| `--ff-only` | 只允许快进合并 |
| `--no-ff` | 禁用快进合并 |
| `--autostash` | 自动暂存和恢复工作区 |
| `-v`, `--verbose` | 显示详细信息 |
| `-q`, `--quiet` | 静默模式 |
| `--all` | 获取所有远程仓库 |
| `--tags` | 获取标签 |
| `--prune` | 清理过期的远程分支引用 |

## 示例

### 基本用法

```bash
# 从默认远程拉取当前分支
git pull

# 从指定远程和分支拉取
git pull origin main
```

### 使用 rebase

避免创建合并提交：

```bash
git pull --rebase origin main
```

::: tip 推荐使用 rebase
使用 `--rebase` 可以保持线性历史，避免不必要的合并提交。
:::

配置默认使用 rebase：

```bash
# 全局配置
git config --global pull.rebase true

# 特定仓库配置
git config pull.rebase true
```

### 只允许快进合并

如果无法快进则中止：

```bash
git pull --ff-only
```

配置默认行为：

```bash
git config --global pull.ff only
```

### 自动暂存

有未提交更改时自动处理：

```bash
git pull --autostash
```

配置默认自动暂存：

```bash
git config --global rebase.autoStash true
```

### 拉取特定分支

```bash
# 拉取远程 develop 分支到当前分支
git pull origin develop

# 拉取并合并到指定本地分支
git pull origin main:local-main
```

### 清理过期引用

```bash
git pull --prune
```

## pull = fetch + merge/rebase

```bash
# git pull 等同于
git fetch origin
git merge origin/main

# git pull --rebase 等同于
git fetch origin
git rebase origin/main
```

## 合并冲突

拉取时可能产生冲突：

```bash
git pull origin main
# Auto-merging src/main.js
# CONFLICT (content): Merge conflict in src/main.js
# Automatic merge failed; fix conflicts and then commit the result.
```

### 解决冲突

```bash
# 编辑冲突文件
vim src/main.js

# 标记为已解决
git add src/main.js

# 完成合并
git commit

# 或中止 pull
git merge --abort
```

### rebase 时的冲突

```bash
git pull --rebase
# 遇到冲突后

# 解决冲突
git add <files>
git rebase --continue

# 或中止
git rebase --abort
```

## 配置上游分支

设置当前分支跟踪远程分支：

```bash
# 方法一：push 时设置
git push -u origin feature

# 方法二：手动设置
git branch --set-upstream-to=origin/feature feature
```

设置后可以直接使用 `git pull`。

## 常见场景

### 开始工作前同步

```bash
git switch main
git pull
```

### 同步功能分支

```bash
# 先更新 main
git switch main
git pull

# 将 main 的更新合并到功能分支
git switch feature
git pull origin main
# 或
git merge main
```

### Fork 仓库同步

```bash
# 添加上游仓库
git remote add upstream https://github.com/original/repo.git

# 拉取上游更新
git pull upstream main

# 推送到自己的 fork
git push origin main
```

## 常见问题

### Q: pull 和 fetch 有什么区别？

| 特性 | pull | fetch |
| --- | --- | --- |
| 下载更新 | ✅ | ✅ |
| 自动合并 | ✅ | ❌ |
| 控制粒度 | 较低 | 较高 |

### Q: 提示 "no tracking information"？

当前分支没有设置上游：

```bash
git branch --set-upstream-to=origin/main main
# 或
git push -u origin main
```

### Q: pull 时提示有未提交的更改？

选项：

1. **提交更改**：
   ```bash
   git commit -am "WIP"
   git pull
   ```

2. **暂存更改**：
   ```bash
   git stash
   git pull
   git stash pop
   ```

3. **使用 autostash**：
   ```bash
   git pull --autostash
   ```

### Q: 如何撤销 pull？

如果是 merge 方式：

```bash
git reset --hard ORIG_HEAD
# 或
git reset --hard HEAD~1
```

如果是 rebase 方式：

```bash
git reflog
git reset --hard HEAD@{n}
```

### Q: 应该用 rebase 还是 merge？

| 场景 | 推荐 |
| --- | --- |
| 个人功能分支 | rebase |
| 公共/共享分支 | merge |
| 保持线性历史 | rebase |
| 保留完整历史 | merge |

### Q: 如何配置默认行为？

```bash
# 默认使用 rebase
git config --global pull.rebase true

# 默认只允许快进
git config --global pull.ff only
```

## 相关命令

- [git fetch](/commands/remote/fetch) - 获取远程更新
- [git push](/commands/remote/push) - 推送更改
- [git merge](/commands/branch/merge) - 合并分支
- [git rebase](/commands/branch/rebase) - 变基
