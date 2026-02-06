# git remote

管理远程仓库。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git remote` 命令用于管理远程仓库的引用。远程仓库是托管在网络上的项目版本，可以与他人协作。

## 语法

```bash
git remote [-v | --verbose]
git remote add <name> <url>
git remote remove <name>
git remote rename <old> <new>
git remote set-url <name> <newurl>
git remote show <name>
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-v`, `--verbose` | 显示远程仓库的 URL |
| `add` | 添加远程仓库 |
| `remove`, `rm` | 移除远程仓库 |
| `rename` | 重命名远程仓库 |
| `set-url` | 修改远程仓库 URL |
| `show` | 显示远程仓库详情 |
| `get-url` | 获取远程仓库 URL |
| `prune` | 删除本地过期的远程分支引用 |
| `update` | 获取所有远程仓库的更新 |

## 示例

### 查看远程仓库

```bash
# 列出远程仓库名称
git remote

# 显示详细信息（包含 URL）
git remote -v
```

输出示例：

```
origin  https://github.com/username/repo.git (fetch)
origin  https://github.com/username/repo.git (push)
```

### 添加远程仓库

```bash
# 添加远程仓库
git remote add origin https://github.com/username/repo.git

# 添加另一个远程仓库
git remote add upstream https://github.com/original/repo.git
```

常见命名：
- `origin`：通常指向自己的仓库（默认）
- `upstream`：通常指向 fork 的源仓库

### 查看远程仓库详情

```bash
git remote show origin
```

输出示例：

```
* remote origin
  Fetch URL: https://github.com/username/repo.git
  Push  URL: https://github.com/username/repo.git
  HEAD branch: main
  Remote branches:
    develop                tracked
    feature/login          tracked
    main                   tracked
  Local branches configured for 'git pull':
    develop merges with remote develop
    main    merges with remote main
  Local refs configured for 'git push':
    develop pushes to develop (up to date)
    main    pushes to main    (up to date)
```

### 修改远程仓库 URL

```bash
# 修改 URL
git remote set-url origin https://github.com/newuser/repo.git

# HTTPS 改为 SSH
git remote set-url origin git@github.com:username/repo.git

# 验证修改
git remote -v
```

### 设置不同的 push 和 fetch URL

```bash
# 设置 push URL
git remote set-url --push origin git@github.com:username/repo.git

# 查看结果
git remote -v
# origin  https://github.com/username/repo.git (fetch)
# origin  git@github.com:username/repo.git (push)
```

### 重命名远程仓库

```bash
git remote rename origin old-origin
git remote rename upstream origin
```

### 删除远程仓库

```bash
git remote remove origin
git remote rm upstream
```

### 清理过期引用

删除远程已删除但本地仍存在的分支引用：

```bash
# 清理特定远程
git remote prune origin

# 获取时自动清理
git fetch --prune
git fetch -p
```

### 获取远程 URL

```bash
git remote get-url origin
git remote get-url --all origin  # 显示所有 URL
```

## 多远程仓库工作流

### Fork 工作流

```bash
# 克隆自己 fork 的仓库
git clone https://github.com/myuser/repo.git
cd repo

# 添加上游仓库
git remote add upstream https://github.com/original/repo.git

# 同步上游更改
git fetch upstream
git merge upstream/main

# 或 rebase
git rebase upstream/main
```

### 多仓库推送

同时推送到多个仓库：

```bash
# 添加第二个 push URL
git remote set-url --add --push origin git@github.com:user/repo.git
git remote set-url --add --push origin git@gitlab.com:user/repo.git

# 查看配置
git remote -v
# origin  git@github.com:user/repo.git (fetch)
# origin  git@github.com:user/repo.git (push)
# origin  git@gitlab.com:user/repo.git (push)

# 推送会同时推送到两个仓库
git push origin main
```

## 配置文件

远程仓库配置存储在 `.git/config`：

```ini
[remote "origin"]
    url = https://github.com/username/repo.git
    fetch = +refs/heads/*:refs/remotes/origin/*

[remote "upstream"]
    url = https://github.com/original/repo.git
    fetch = +refs/heads/*:refs/remotes/upstream/*

[branch "main"]
    remote = origin
    merge = refs/heads/main
```

## 常见问题

### Q: origin 是什么？

`origin` 是克隆仓库时自动创建的默认远程名称，指向克隆源。可以重命名或添加其他远程。

### Q: 如何更换远程仓库？

```bash
git remote set-url origin <new-url>
```

### Q: 远程分支不显示怎么办？

```bash
# 获取远程信息
git fetch origin

# 查看远程分支
git branch -r
```

### Q: 如何删除远程分支？

```bash
git push origin --delete branch-name
```

### Q: 如何查看远程和本地分支的对应关系？

```bash
git branch -vv
```

## 相关命令

- [git fetch](/commands/remote/fetch) - 获取远程更新
- [git pull](/commands/remote/pull) - 拉取并合并
- [git push](/commands/remote/push) - 推送更改
- [git clone](/commands/basic/clone) - 克隆仓库
