# git push

将本地提交推送到远程仓库。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git push` 将本地分支的提交上传到远程仓库。这是与团队共享工作成果的主要方式。

## 语法

```bash
git push [<remote>] [<refspec>...]
git push -u <remote> <branch>
git push --force
git push --tags
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-u`, `--set-upstream` | 设置上游分支并推送 |
| `-f`, `--force` | 强制推送（覆盖远程） |
| `--force-with-lease` | 安全的强制推送 |
| `--all` | 推送所有分支 |
| `--tags` | 推送所有标签 |
| `--delete` | 删除远程分支 |
| `--dry-run` | 模拟运行 |
| `-v`, `--verbose` | 显示详细信息 |
| `-q`, `--quiet` | 静默模式 |

## 示例

### 基本用法

```bash
# 推送当前分支到默认远程
git push

# 推送到指定远程和分支
git push origin main
```

### 首次推送

设置上游分支：

```bash
git push -u origin main
git push --set-upstream origin main
```

设置后，以后可以直接使用 `git push`。

### 推送新分支

```bash
# 创建并推送新分支
git switch -c feature/login
git push -u origin feature/login
```

### 强制推送

::: danger 危险操作
强制推送会覆盖远程历史，可能导致协作者丢失工作。只在个人分支上使用！
:::

```bash
# 强制推送（危险）
git push --force
git push -f

# 安全的强制推送（推荐）
git push --force-with-lease
```

`--force-with-lease` 会检查远程是否有新提交，如果有则拒绝推送。

### 删除远程分支

```bash
git push origin --delete feature/old-branch
git push origin :feature/old-branch  # 简写形式
```

### 推送标签

```bash
# 推送单个标签
git push origin v1.0.0

# 推送所有标签
git push --tags
git push origin --tags

# 推送轻量标签和附注标签
git push --follow-tags
```

### 推送到不同名的远程分支

```bash
# 将本地 develop 推送到远程 main
git push origin develop:main

# 将本地 feature 推送到远程 feature-v2
git push origin feature:feature-v2
```

### 推送所有分支

```bash
git push --all origin
```

### 模拟推送

查看会推送什么，但不实际执行：

```bash
git push --dry-run origin main
```

## 推送被拒绝

### non-fast-forward 错误

```
! [rejected]        main -> main (non-fast-forward)
error: failed to push some refs to 'origin'
```

原因：远程有本地没有的提交。

解决方法：

```bash
# 方法一：先拉取再推送
git pull origin main
git push origin main

# 方法二：使用 rebase
git pull --rebase origin main
git push origin main

# 方法三：强制推送（慎用）
git push --force-with-lease origin main
```

### 权限不足

```
remote: Permission denied
```

检查：
- SSH 密钥配置
- 仓库访问权限
- 认证令牌

## 推送策略

### simple（默认，Git 2.0+）

只推送当前分支到同名的上游分支：

```bash
git config --global push.default simple
```

### current

推送当前分支到同名的远程分支：

```bash
git config --global push.default current
```

### matching

推送所有同名的本地分支：

```bash
git config --global push.default matching
```

### upstream

推送当前分支到配置的上游分支（可能不同名）：

```bash
git config --global push.default upstream
```

## 常见场景

### 日常推送

```bash
git add .
git commit -m "feat: 新功能"
git push
```

### Rebase 后推送

```bash
git rebase main
git push --force-with-lease origin feature
```

### 修改提交后推送

```bash
git commit --amend
git push --force-with-lease
```

### 同步 fork

```bash
git pull upstream main
git push origin main
```

## 钩子和 CI/CD

推送可能触发：
- 远程钩子（pre-receive, post-receive）
- CI/CD 流水线
- 自动部署

## 常见问题

### Q: 推送时要求输入密码？

配置 SSH 或凭据存储：

```bash
# 使用 SSH
git remote set-url origin git@github.com:user/repo.git

# 缓存密码（HTTPS）
git config --global credential.helper cache

# Windows 凭据管理器
git config --global credential.helper wincred

# macOS 钥匙串
git config --global credential.helper osxkeychain
```

### Q: 如何撤销已推送的提交？

```bash
# 方法一：revert（安全）
git revert HEAD
git push

# 方法二：reset + force push（危险）
git reset --hard HEAD~1
git push --force-with-lease
```

### Q: push 和 pull 有什么关系？

- `push`：本地 → 远程
- `pull`：远程 → 本地

### Q: 如何只推送部分提交？

```bash
# 推送到特定提交
git push origin abc1234:main
```

### Q: 为什么 --force-with-lease 比 --force 安全？

`--force-with-lease` 会检查远程引用是否与预期一致。如果其他人已经推送了新提交，它会拒绝强制推送，防止覆盖他人工作。

```bash
# 安全的强制推送
git push --force-with-lease origin feature

# 指定期望的远程状态
git push --force-with-lease=feature:abc1234 origin feature
```

## 相关命令

- [git pull](/commands/remote/pull) - 拉取更新
- [git fetch](/commands/remote/fetch) - 获取更新
- [git remote](/commands/remote/remote) - 管理远程仓库
- [git branch](/commands/branch/branch) - 分支管理
