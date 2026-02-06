# git stash

临时保存工作区的修改，以便在切换分支或执行其他操作后恢复。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git stash` 命令用于临时保存工作区中未提交的修改，包括已暂存和未暂存的更改。这使得你可以在不提交当前工作的情况下切换分支、拉取更新或执行其他 Git 操作，之后再恢复之前的工作状态。

## 语法

```bash
git stash list [<options>]
git stash show [<options>] [<stash>]
git stash drop [<stash>]
git stash ( pop | apply ) [--index] [-q|--quiet] [<stash>]
git stash branch <branchname> [<stash>]
git stash [push [-p|--patch] [-k|--[no-]keep-index] [-u|--include-untracked] [-a|--all] [-m|--message <message>] [--] [<pathspec>...]]
git stash clear
git stash create [<message>]
git stash store [-m|--message <message>] [-q|--quiet] <commit>
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `push` | 保存当前工作区的修改（默认行为） |
| `-m <message>, --message=<message>` | 为 stash 提供描述性消息 |
| `-u, --include-untracked` | 同时保存未跟踪的文件 |
| `-a, --all` | 同时保存未跟踪和被忽略的文件 |
| `-k, --keep-index` | 保留暂存区的修改，只 stash 未暂存的修改 |
| `-p, --patch` | 交互式选择要 stash 的修改 |
| `list` | 查看所有 stash |
| `show` | 查看指定 stash 的内容 |
| `pop` | 应用 stash 并从列表中删除 |
| `apply` | 应用 stash 但保留在列表中 |
| `drop` | 删除指定 stash |
| `clear` | 删除所有 stash |
| `branch` | 基于 stash 创建新分支 |
| `create` | 创建 stash 但不保存到列表 |
| `store` | 保存创建的 stash 到列表 |

## 示例

### 基本用法

#### 保存当前工作

::: code-group

```bash [Mac/Linux]
# 保存当前工作（默认消息）
git stash

# 保存当前工作并添加描述
git stash push -m "WIP: 正在实现登录功能"

# 保存未跟踪的文件
git stash push -u

# 保存所有文件（包括被忽略的）
git stash push -a
```

```powershell [Windows]
# 保存当前工作（默认消息）
git stash

# 保存当前工作并添加描述
git stash push -m "WIP: 正在实现登录功能"

# 保存未跟踪的文件
git stash push -u

# 保存所有文件（包括被忽略的）
git stash push -a
```

:::

#### 查看 stash 列表

```bash
# 查看所有 stash
git stash list

# 输出示例
# stash@{0}: WIP on main: 8a1b2c3 实现用户认证
# stash@{1}: WIP on feature: 4d5e6f7 添加新功能
```

#### 查看 stash 内容

```bash
# 查看最近一次 stash 的内容差异
git stash show

# 查看指定 stash 的内容差异
git stash show stash@{1}

# 查看详细差异（包括文件内容）
git stash show -p
```

#### 应用 stash

```bash
# 应用最近一次 stash 并从列表中删除
git stash pop

# 应用指定 stash 并从列表中删除
git stash pop stash@{1}

# 应用 stash 但保留在列表中
git stash apply

# 应用指定 stash 但保留在列表中
git stash apply stash@{1}

# 应用 stash 并恢复暂存状态
git stash apply --index
```

#### 删除 stash

```bash
# 删除最近一次 stash
git stash drop

# 删除指定 stash
git stash drop stash@{1}

# 删除所有 stash
git stash clear
```

### 高级用法

#### 交互式 stash

```bash
# 交互式选择要 stash 的修改
git stash push -p
```

执行后会显示每个修改块，你可以选择：
- `y` - stash 此块
- `n` - 不 stash 此块
- `q` - 退出
- `a` - stash 剩余所有块
- `d` - 不 stash 剩余所有块
- `s` - 分割此块
- `e` - 手动编辑此块

#### 基于 stash 创建分支

```bash
# 基于最近一次 stash 创建新分支
git stash branch feature-login

# 基于指定 stash 创建新分支
git stash branch bugfix stash@{2}
```

#### 保留暂存区的修改

```bash
# 只 stash 未暂存的修改，保留暂存区
git stash push -k

# 等同于
git stash --keep-index
```

#### Stash 特定文件

```bash
# 只 stash 指定文件
git stash push -- src/main.js

# 只 stash 特定目录
git stash push -- src/
```

## Stash 的工作原理

`git stash` 实际上是创建一个特殊的提交，包含了工作区的修改，但这个提交不会出现在分支历史中。当你应用 stash 时，Git 会将这些修改应用到当前工作区。

## 常见问题

### Q: stash 会保存哪些内容？

默认情况下，`git stash` 会保存：
- 已暂存的修改
- 未暂存的修改

不会保存：
- 未跟踪的文件（需要使用 `-u` 选项）
- 被忽略的文件（需要使用 `-a` 选项）

### Q: 如何恢复 stash 中的特定文件？

可以使用 `git checkout` 或 `git restore` 从 stash 中恢复特定文件：

::: code-group

```bash [Mac/Linux]
# 从 stash 中恢复特定文件到工作区
git checkout stash@{0} -- src/main.js

# 或使用 git restore
git restore --source=stash@{0} src/main.js
```

```powershell [Windows]
# 从 stash 中恢复特定文件到工作区
git checkout stash@{0} -- src/main.js

# 或使用 git restore
git restore --source=stash@{0} src/main.js
```

:::

### Q: stash 与 commit 有什么区别？

- `git stash`：临时保存修改，不会出现在分支历史中
- `git commit`：永久保存修改，会出现在分支历史中

### Q: 如何解决 stash 冲突？

当应用 stash 时遇到冲突：

1. Git 会提示冲突文件
2. 手动编辑冲突文件，解决冲突
3. 使用 `git add` 标记冲突已解决
4. 不需要额外的 `git commit`，冲突解决后 stash 会自动应用

### Q: 可以在不同分支之间使用 stash 吗？

可以。`git stash` 是全局的，可以在任何分支上应用。

## 相关命令

- [git branch](/commands/branch/branch) - 管理分支
- [git checkout](/commands/branch/checkout) - 切换分支或恢复文件
- [git switch](/commands/branch/switch) - 切换分支
- [git commit](/commands/basic/commit) - 提交修改