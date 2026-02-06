# git alias

管理 Git 命令的别名，简化常用命令的输入。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git alias` 命令是 `git config` 的一个特殊用法，用于为 Git 命令创建别名，从而简化常用命令的输入。别名可以大大提高使用 Git 的效率，特别是对于那些经常使用的复杂命令。

## 语法

```bash
# 创建别名
git config [<scope>] alias.<alias-name> <git-command>

# 查看别名
git config [<scope>] --get alias.<alias-name>

# 查看所有别名
git config [<scope>] --get-regexp alias

# 删除别名
git config [<scope>] --unset alias.<alias-name>
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--local` | 局部作用域（默认），只对当前仓库有效 |
| `--global` | 全局作用域，对当前用户的所有仓库有效 |
| `--system` | 系统作用域，对系统上所有用户的所有仓库有效 |
| `<alias-name>` | 别名名称 |
| `<git-command>` | 原始 Git 命令 |

## 示例

### 基本用法

#### 创建常用命令别名

::: code-group

```bash [Mac/Linux]
# 创建全局别名
git config --global alias.st status
git config --global alias.ci commit
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"

# 创建局部别名（只对当前仓库有效）
git config alias.st status
git config alias.ci commit
```

```powershell [Windows]
# 创建全局别名
git config --global alias.st status
git config --global alias.ci commit
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"

# 创建局部别名（只对当前仓库有效）
git config alias.st status
git config alias.ci commit
```

:::

#### 使用别名

```bash
# 使用别名执行命令
git st  # 等同于 git status
git ci -m "提交消息"  # 等同于 git commit -m "提交消息"
git co main  # 等同于 git checkout main
git br  # 等同于 git branch
git unstage file.txt  # 等同于 git reset HEAD -- file.txt
git last  # 等同于 git log -1 HEAD
```

#### 查看别名

```bash
# 查看所有全局别名
git config --global --get-regexp alias

# 查看所有局部别名
git config --local --get-regexp alias

# 查看特定别名
git config --global --get alias.st
git config --global --get alias.ci
```

#### 删除别名

```bash
# 删除全局别名
git config --global --unset alias.st
git config --global --unset alias.ci

# 删除局部别名
git config --unset alias.st
git config --unset alias.ci
```

### 高级用法

#### 创建复杂命令的别名

```bash
# 创建查看提交历史的美观别名
git config --global alias.lg "log --oneline --graph --decorate --all"
git config --global alias.lga "log --oneline --graph --decorate --all"
git config --global alias.logg "log --graph --abbrev-commit --decorate --format=format:'%C(bold blue)%h%C(reset) - %C(bold green)(%ar)%C(reset) %C(white)%s%C(reset) %C(dim white)- %an%C(reset)%C(bold yellow)%d%C(reset)' --all"

# 创建查看差异的别名
git config --global alias.df "diff"
git config --global alias.dfc "diff --cached"
git config --global alias.dfm "diff master.."

# 创建分支管理的别名
git config --global alias.ba "branch -a"
git config --global alias.bd "branch -d"
git config --global alias.bD "branch -D"
git config --global alias.bv "branch -v"

# 创建远程仓库管理的别名
git config --global alias.rem "remote -v"
git config --global alias.fet "fetch"
git config --global alias.pul "pull"
git config --global alias.push "push"

# 创建 stash 相关的别名
git config --global alias.sta "stash"
git config --global alias.stal "stash list"
git config --global alias.stap "stash pop"
git config --global alias.staa "stash apply"

# 创建标签相关的别名
git config --global alias.ta "tag -a"
git config --global alias.tl "tag -l"
git config --global alias.tv "tag -v"
```

#### 创建带参数的别名

```bash
# 创建带参数的别名（使用函数）
git config --global alias.ac "!git add -A && git commit -m"
git config --global alias.adog "log --all --decorate --oneline --graph"
git config --global alias.sync "!git fetch origin && git rebase origin/main"

# 使用带参数的别名
git ac "添加并提交所有更改"
git adog
git sync
```

#### 创建组合命令别名

```bash
# 创建组合命令别名
git config --global alias.amend "commit --amend --no-edit"
git config --global alias.reset-hard "reset --hard HEAD"
git config --global alias.cleanup "!git reset --hard HEAD && git clean -df"
git config --global alias.prepush "!git status && git diff HEAD"

# 使用组合命令别名
git amend  # 修正上次提交
git reset-hard  # 硬重置到上次提交
git cleanup  # 清理所有更改
git prepush  # 推送前检查
```

## 常用别名推荐

### 基础命令别名

| 别名 | 原始命令 | 说明 |
| --- | --- | --- |
| `st` | `status` | 查看工作区状态 |
| `ci` | `commit` | 提交更改 |
| `co` | `checkout` | 切换分支或恢复文件 |
| `br` | `branch` | 管理分支 |
| `unstage` | `reset HEAD --` | 取消暂存文件 |
| `last` | `log -1 HEAD` | 查看最后一次提交 |
| `lg` | `log --oneline --graph --decorate --all` | 美观的提交历史 |

### 分支管理别名

| 别名 | 原始命令 | 说明 |
| --- | --- | --- |
| `ba` | `branch -a` | 查看所有分支（包括远程） |
| `bd` | `branch -d` | 删除分支 |
| `bD` | `branch -D` | 强制删除分支 |
| `bv` | `branch -v` | 查看分支详细信息 |
| `nb` | `checkout -b` | 创建并切换到新分支 |

### 远程仓库别名

| 别名 | 原始命令 | 说明 |
| --- | --- | --- |
| `rem` | `remote -v` | 查看远程仓库 |
| `fet` | `fetch` | 从远程获取更新 |
| `pul` | `pull` | 拉取远程更新 |
| `push` | `push` | 推送本地更改 |
| `puf` | `push --force` | 强制推送 |

### 差异查看别名

| 别名 | 原始命令 | 说明 |
| --- | --- | --- |
| `df` | `diff` | 查看工作区差异 |
| `dfc` | `diff --cached` | 查看暂存区差异 |
| `dfm` | `diff master..` | 与主分支比较差异 |
| `dff` | `diff HEAD~1 HEAD` | 与上一次提交比较差异 |

### Stash 相关别名

| 别名 | 原始命令 | 说明 |
| --- | --- | --- |
| `sta` | `stash` | 保存工作区更改 |
| `stal` | `stash list` | 查看 stash 列表 |
| `stap` | `stash pop` | 应用并删除 stash |
| `staa` | `stash apply` | 应用 stash 但保留 |
| `stac` | `stash clear` | 清空所有 stash |

### 标签相关别名

| 别名 | 原始命令 | 说明 |
| --- | --- | --- |
| `ta` | `tag -a` | 创建带注释的标签 |
| `tl` | `tag -l` | 列出所有标签 |
| `tv` | `tag -v` | 验证标签 |

## 别名的工作原理

Git 别名存储在配置文件中，当你使用别名时，Git 会在执行命令前将别名替换为原始命令。别名可以是简单的命令替换，也可以是复杂的命令组合，甚至可以是 shell 函数。

## 常见问题

### Q: 如何查看所有已设置的别名？

```bash
# 查看所有全局别名
git config --global --get-regexp alias

# 查看所有局部别名
git config --local --get-regexp alias

# 查看所有别名（包括全局和局部）
git config --list | grep alias
```

### Q: 如何创建带空格的别名命令？

需要使用引号将命令包裹起来：

```bash
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"
```

### Q: 如何创建执行多个命令的别名？

使用 `!` 前缀来执行 shell 命令：

```bash
git config --global alias.ac "!git add -A && git commit -m"
git config --global alias.cleanup "!git reset --hard HEAD && git clean -df"
```

### Q: 别名可以覆盖 Git 的内置命令吗？

是的，别名可以覆盖 Git 的内置命令，但不推荐这样做，因为可能会导致混淆。

### Q: 如何在别名中使用参数？

使用 `!` 前缀创建的别名可以接受参数：

```bash
git config --global alias.ac "!git add -A && git commit -m"

# 使用方法
git ac "这是提交消息"
```

## 相关命令

- [git config](/commands/config/config) - 配置 Git
- [git status](/commands/basic/status) - 查看工作区状态
- [git commit](/commands/basic/commit) - 提交更改
- [git checkout](/commands/branch/checkout) - 切换分支或恢复文件
- [git branch](/commands/branch/branch) - 管理分支