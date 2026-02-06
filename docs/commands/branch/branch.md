# git branch

列出、创建或删除分支。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git branch` 命令用于管理分支：列出现有分支、创建新分支、删除分支、重命名分支等。分支是 Git 中用于并行开发的核心功能。

## 语法

```bash
git branch [options] [<branchname>] [<start-point>]
git branch (-m | -M) [<oldbranch>] <newbranch>
git branch (-d | -D) <branchname>...
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-a`, `--all` | 列出所有分支（本地和远程） |
| `-r`, `--remotes` | 列出远程分支 |
| `-v`, `--verbose` | 显示每个分支的最后一次提交 |
| `-vv` | 显示分支及其上游分支 |
| `-d`, `--delete` | 删除已合并的分支 |
| `-D` | 强制删除分支（即使未合并） |
| `-m`, `--move` | 重命名分支 |
| `-M` | 强制重命名分支 |
| `-c`, `--copy` | 复制分支 |
| `--merged` | 列出已合并到当前分支的分支 |
| `--no-merged` | 列出未合并到当前分支的分支 |
| `--set-upstream-to=<upstream>` | 设置上游分支 |
| `--unset-upstream` | 取消上游分支设置 |
| `--contains <commit>` | 列出包含指定提交的分支 |

## 示例

### 列出分支

```bash
# 列出本地分支
git branch

# 列出远程分支
git branch -r

# 列出所有分支
git branch -a

# 详细信息
git branch -v
git branch -vv  # 包含上游分支信息
```

输出示例：

```
* main
  develop
  feature/login
  feature/payment
```

`*` 表示当前所在分支。

### 创建分支

```bash
# 创建新分支（不切换）
git branch feature/new-feature

# 从特定提交创建分支
git branch bugfix/issue-123 abc1234

# 从特定分支创建
git branch feature/copy develop

# 创建并切换到新分支
git checkout -b feature/new-feature
git switch -c feature/new-feature  # Git 2.23+
```

### 删除分支

```bash
# 删除已合并的分支
git branch -d feature/completed

# 强制删除（即使未合并）
git branch -D feature/abandoned

# 删除多个分支
git branch -d branch1 branch2 branch3
```

::: warning 注意
- `-d` 只能删除已合并的分支
- `-D` 可以删除未合并的分支，但会丢失未合并的提交
- 不能删除当前所在的分支
:::

### 删除远程分支

```bash
git push origin --delete feature/old-feature
git push origin :feature/old-feature  # 简写形式
```

### 重命名分支

```bash
# 重命名当前分支
git branch -m new-name

# 重命名指定分支
git branch -m old-name new-name

# 强制重命名（即使新名称已存在）
git branch -M old-name new-name
```

### 设置上游分支

```bash
# 设置当前分支的上游
git branch --set-upstream-to=origin/main

# 设置指定分支的上游
git branch --set-upstream-to=origin/develop develop

# 取消上游设置
git branch --unset-upstream
```

::: tip 在推送时设置上游
```bash
git push -u origin feature/new-feature
```
:::

### 查看已合并/未合并分支

```bash
# 列出已合并到当前分支的分支
git branch --merged

# 列出未合并到当前分支的分支
git branch --no-merged

# 列出已合并到 main 的分支
git branch --merged main
```

### 查看包含特定提交的分支

```bash
git branch --contains abc1234
git branch -a --contains abc1234  # 包括远程分支
```

### 分支排序

```bash
# 按提交日期排序
git branch --sort=-committerdate

# 按作者日期排序
git branch --sort=-authordate
```

## 分支命名规范

推荐的分支命名格式：

| 类型 | 格式 | 示例 |
| --- | --- | --- |
| 功能 | `feature/<name>` | `feature/user-auth` |
| 修复 | `bugfix/<name>` | `bugfix/login-error` |
| 热修复 | `hotfix/<name>` | `hotfix/security-patch` |
| 发布 | `release/<version>` | `release/1.0.0` |
| 支持 | `support/<version>` | `support/1.x` |

命名建议：
- 使用小写字母和短横线
- 名称应简洁且描述性强
- 可以包含 issue 编号：`feature/123-add-login`

## 常用工作流

### Git Flow

```bash
# 主要分支
main        # 生产环境代码
develop     # 开发主分支

# 支持分支
feature/*   # 功能开发
release/*   # 发布准备
hotfix/*    # 紧急修复
```

### GitHub Flow

```bash
main        # 主分支，始终可部署
feature/*   # 功能分支，从 main 创建，合并回 main
```

## 在脚本中使用

### 获取当前分支名

```bash
# 方法一
git branch --show-current

# 方法二
git rev-parse --abbrev-ref HEAD
```

### 检查分支是否存在

```bash
if git rev-parse --verify branch-name >/dev/null 2>&1; then
    echo "分支存在"
else
    echo "分支不存在"
fi
```

### 批量删除已合并分支

::: code-group

```bash [Mac/Linux]
git branch --merged | grep -v '\*\|main\|develop' | xargs -n 1 git branch -d
```

```powershell [Windows]
git branch --merged | Where-Object { $_ -notmatch '\*|main|develop' } | ForEach-Object { git branch -d $_.Trim() }
```

:::

## 常见问题

### Q: 如何查看远程分支的详细信息？

```bash
git remote show origin
```

### Q: 如何同步远程分支列表？

```bash
# 获取远程更新并清理已删除的远程分支
git fetch --prune
git fetch -p  # 简写
```

### Q: 本地分支落后远程怎么办？

```bash
git pull
# 或
git fetch origin
git merge origin/main
```

### Q: 如何基于远程分支创建本地分支？

```bash
git checkout -b local-branch origin/remote-branch
# 或
git switch -c local-branch origin/remote-branch
```

## 相关命令

- [git checkout](/commands/branch/checkout) - 切换分支
- [git switch](/commands/branch/switch) - 切换分支（推荐）
- [git merge](/commands/branch/merge) - 合并分支
- [git rebase](/commands/branch/rebase) - 变基
