# git reset

重置当前分支的 HEAD 指针，可用于撤销提交或修改工作区状态。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git reset` 命令用于移动当前分支的 HEAD 指针，可以：
- 撤销尚未推送的本地提交
- 取消暂存的文件
- 重置工作区到指定状态

根据不同的参数，`git reset` 有三种主要模式：
1. **soft** - 仅移动 HEAD 指针，保持暂存区和工作区不变
2. **mixed** (默认) - 移动 HEAD 指针，重置暂存区，但保持工作区不变
3. **hard** - 移动 HEAD 指针，同时重置暂存区和工作区

## 语法

```bash
git reset [<mode>] [<commit>]
git reset [<mode>] HEAD -- <pathspec>...
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--soft` | 软重置，仅移动 HEAD 指针 |
| `--mixed` | 混合重置（默认），移动 HEAD 指针并重置暂存区 |
| `--hard` | 硬重置，移动 HEAD 指针并重置暂存区和工作区 |
| `--merge` | 合并重置，保留未提交的本地更改 |
| `--keep` | 保留重置，保留未提交的本地更改但不合并 |
| `-q, --quiet` | 静默模式，不显示重置信息 |
| `<commit>` | 目标提交，可以是提交哈希、分支名或相对引用（如 `HEAD~1`） |
| `<pathspec>` | 指定要重置的文件路径 |

## 示例

### 基本用法

#### 软重置（撤销最后一次提交但保留更改）

::: code-group

```bash [Mac/Linux]
# 撤销最后一次提交，更改保留在暂存区
git reset --soft HEAD~1
```

```powershell [Windows]
# 撤销最后一次提交，更改保留在暂存区
git reset --soft HEAD~1
```

:::

#### 混合重置（默认，撤销最后一次提交并取消暂存）

::: code-group

```bash [Mac/Linux]
# 撤销最后一次提交，更改保留在工作区但未暂存
git reset HEAD~1

# 或明确指定 mixed 模式
git reset --mixed HEAD~1
```

```powershell [Windows]
# 撤销最后一次提交，更改保留在工作区但未暂存
git reset HEAD~1

# 或明确指定 mixed 模式
git reset --mixed HEAD~1
```

:::

#### 硬重置（完全撤销最后一次提交，丢弃所有更改）

::: code-group

```bash [Mac/Linux]
# 完全撤销最后一次提交，丢弃所有更改
git reset --hard HEAD~1
```

```powershell [Windows]
# 完全撤销最后一次提交，丢弃所有更改
git reset --hard HEAD~1
```

:::

::: warning 注意
`git reset --hard` 会丢弃所有未提交的更改，操作前请确保已备份重要内容。
:::

### 重置到特定提交

```bash
# 重置到指定提交（使用提交哈希）
git reset --hard a1b2c3d

# 重置到 3 个提交之前
git reset --hard HEAD~3

# 重置到特定分支的状态
git reset --hard develop
```

### 取消暂存的文件

```bash
# 取消所有暂存的文件
git reset HEAD

# 取消暂存特定文件
git reset HEAD -- file.txt

# 取消暂存特定目录
git reset HEAD -- src/
```

### 合并重置

```bash
# 重置到指定提交，同时保留未提交的本地更改
git reset --merge HEAD~1
```

### 保留重置

```bash
# 重置到指定提交，保留未提交的本地更改但不合并
git reset --keep HEAD~1
```

## 重置模式对比

| 模式 | HEAD 指针 | 暂存区 | 工作区 | 适用场景 |
| --- | --- | --- | --- | --- |
| `--soft` | ✅ 移动 | ✅ 不变 | ✅ 不变 | 撤销提交但保留更改，准备重新提交 |
| `--mixed` | ✅ 移动 | ❌ 重置 | ✅ 不变 | 撤销提交并取消暂存，准备重新修改 |
| `--hard` | ✅ 移动 | ❌ 重置 | ❌ 重置 | 完全撤销所有更改，回到指定状态 |
| `--merge` | ✅ 移动 | ❌ 重置 | ✅ 保留未提交更改 | 重置时保留本地修改 |
| `--keep` | ✅ 移动 | ❌ 重置 | ✅ 保留未提交更改 | 重置时保留本地修改（更安全） |

## 常见问题

### Q: reset 和 revert 有什么区别？

- `git reset`：移动 HEAD 指针，修改分支历史，不适用于已推送的提交
- `git revert`：创建新提交来撤销更改，保留分支历史，适用于已推送的提交

### Q: 如何恢复被 reset --hard 丢弃的更改？

可以使用 `git reflog` 找到之前的提交，然后重置回去：

::: code-group

```bash [Mac/Linux]
# 查看引用日志
git reflog

# 重置到被丢弃的提交
git reset --hard HEAD@{1}
```

```powershell [Windows]
# 查看引用日志
git reflog

# 重置到被丢弃的提交
git reset --hard HEAD@{1}
```

:::

### Q: 如何取消 git reset 操作？

如果刚刚执行了 `git reset`，可以：

```bash
# 查看最近的操作
git reflog

# 恢复到 reset 之前的状态
git reset --hard HEAD@{1}
```

### Q: reset 对远程分支有影响吗？

`git reset` 只影响本地分支。如果要更新远程分支，需要使用 `git push --force`，但这可能会破坏他人的工作，应谨慎使用。

## 相关命令

- [git revert](/commands/undo/revert) - 创建新提交来撤销更改
- [git restore](/commands/undo/restore) - 恢复工作区文件
- [git reflog](/commands/advanced/reflog) - 查看引用日志
- [git clean](/commands/undo/clean) - 清理未跟踪的文件