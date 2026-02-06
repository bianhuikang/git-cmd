# git fetch

从远程仓库获取更新。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git fetch` 从远程仓库下载提交、分支和标签，但不会自动合并到当前分支。这是一个安全的操作，可以先查看更新再决定是否合并。

## 语法

```bash
git fetch [<remote>] [<refspec>...]
git fetch --all
git fetch --prune
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `<remote>` | 远程仓库名称（默认 origin） |
| `--all` | 获取所有远程仓库的更新 |
| `-p`, `--prune` | 删除本地已不存在于远程的分支引用 |
| `-t`, `--tags` | 获取所有标签 |
| `--no-tags` | 不获取标签 |
| `-f`, `--force` | 强制更新 |
| `--depth=<n>` | 限制获取的历史深度 |
| `-v`, `--verbose` | 显示详细信息 |
| `-q`, `--quiet` | 静默模式 |
| `--dry-run` | 模拟运行，不实际获取 |

## 示例

### 基本用法

```bash
# 获取默认远程（origin）的更新
git fetch

# 获取指定远程的更新
git fetch origin
git fetch upstream
```

### 获取特定分支

```bash
# 获取特定分支
git fetch origin main

# 获取多个分支
git fetch origin main develop
```

### 获取所有远程

```bash
git fetch --all
```

### 清理过期分支

删除远程已删除但本地仍存在的引用：

```bash
git fetch --prune
git fetch -p

# 对所有远程清理
git fetch --all --prune
```

### 获取标签

```bash
# 获取所有标签
git fetch --tags

# 获取更新时包含标签（默认行为）
git fetch origin
```

### 查看获取的内容

```bash
# 详细输出
git fetch -v origin
```

输出示例：

```
From https://github.com/username/repo
   abc1234..def5678  main       -> origin/main
 * [new branch]      feature    -> origin/feature
 - [deleted]         (none)     -> origin/old-branch
```

### 获取后查看差异

```bash
# 获取更新
git fetch origin

# 查看本地和远程的差异
git log main..origin/main
git log origin/main..main

# 查看文件差异
git diff main origin/main
```

### 浅获取

限制获取的历史深度：

```bash
# 只获取最近 10 次提交
git fetch --depth=10 origin

# 加深已有的浅克隆
git fetch --deepen=20
```

### 获取特定引用

```bash
# 获取 PR（GitHub）
git fetch origin pull/123/head:pr-123

# 获取 MR（GitLab）
git fetch origin merge-requests/123/head:mr-123
```

## fetch vs pull

| 特性 | fetch | pull |
| --- | --- | --- |
| 下载更新 | ✅ | ✅ |
| 自动合并 | ❌ | ✅ |
| 安全性 | 更安全 | 可能产生冲突 |
| 灵活性 | 可先查看再合并 | 一步完成 |

推荐工作流：

```bash
# 方法一：fetch + merge（推荐）
git fetch origin
git log origin/main  # 查看更新
git merge origin/main

# 方法二：fetch + rebase
git fetch origin
git rebase origin/main

# 方法三：直接 pull
git pull origin main
```

## 远程分支跟踪

获取后，远程分支保存为远程跟踪分支：

```bash
# 查看远程跟踪分支
git branch -r

# 输出
origin/main
origin/develop
origin/feature/login
```

这些分支是只读的，代表远程仓库的状态。

## 配置自动 prune

```bash
# 配置特定远程
git config remote.origin.prune true

# 全局配置
git config --global fetch.prune true
```

## 常见场景

### 同步 fork 仓库

```bash
# 添加上游仓库
git remote add upstream https://github.com/original/repo.git

# 获取上游更新
git fetch upstream

# 合并到本地主分支
git checkout main
git merge upstream/main

# 推送到自己的 fork
git push origin main
```

### 获取同事的分支

```bash
# 获取所有远程分支
git fetch origin

# 检出同事的分支
git checkout -b colleague-feature origin/colleague-feature
```

### 定期同步

```bash
# 获取并清理
git fetch --all --prune

# 查看所有分支状态
git branch -vv
```

## 常见问题

### Q: fetch 后如何合并？

```bash
git fetch origin
git merge origin/main

# 或使用 rebase
git rebase origin/main
```

### Q: 如何只获取某个分支？

```bash
git fetch origin branch-name
```

### Q: 获取后看不到新分支？

```bash
# 查看远程分支
git branch -r

# 获取并查看
git fetch origin
git branch -a
```

### Q: 如何获取所有标签？

```bash
git fetch --tags
```

### Q: fetch 和 clone 有什么区别？

- `clone`：首次获取完整仓库
- `fetch`：更新已有仓库

## 相关命令

- [git pull](/commands/remote/pull) - 拉取并合并
- [git push](/commands/remote/push) - 推送更改
- [git remote](/commands/remote/remote) - 管理远程仓库
- [git merge](/commands/branch/merge) - 合并分支
