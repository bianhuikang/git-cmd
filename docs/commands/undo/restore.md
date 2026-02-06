# git restore

恢复工作区或暂存区的文件到指定状态，是 Git 2.23+ 引入的新命令。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git restore` 命令用于恢复工作区或暂存区的文件，它是 Git 2.23 版本引入的新命令，旨在替代 `git checkout` 的部分功能，使命令职责更加清晰：

- `git restore` - 用于恢复文件
- `git switch` - 用于切换分支

## 语法

```bash
git restore [<options>] [--source=<tree>] [--staged] [--worktree] <pathspec>...
git restore [<options>] [--source=<tree>] --staged <pathspec>...
git restore [<options>] [--source=<tree>] --worktree <pathspec>...
git restore [<options>] --source=<tree> --staged --worktree <pathspec>...
git restore --staged --worktree <pathspec>...
git restore --conflict=<style> [<pathspec>...]
git restore --quit [<pathspec>...]
git restore --abort [<pathspec>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--source=<tree>` | 指定恢复的源，可以是提交、分支或标签 |
| `--staged` | 恢复暂存区的文件 |
| `--worktree` | 恢复工作区的文件（默认） |
| `--both` | 同时恢复暂存区和工作区的文件 |
| `-p, --patch` | 交互式恢复，逐块选择要恢复的内容 |
| `--ours` | 恢复为我们的版本（当前分支） |
| `--theirs` | 恢复为他们的版本（合并的分支） |
| `--conflict=<style>` | 指定冲突解决样式（merge、diff3） |
| `-q, --quiet` | 静默模式，不显示恢复信息 |
| `-v, --verbose` | 详细模式，显示更多信息 |
| `--progress` | 显示恢复进度 |
| `--no-progress` | 不显示恢复进度 |

## 示例

### 基本用法

#### 从暂存区恢复到工作区

::: code-group

```bash [Mac/Linux]
# 从暂存区恢复文件到工作区（撤销工作区修改）
git restore file.txt

# 恢复多个文件
git restore file1.txt file2.txt

# 恢复整个目录
git restore src/
```

```powershell [Windows]
# 从暂存区恢复文件到工作区（撤销工作区修改）
git restore file.txt

# 恢复多个文件
git restore file1.txt file2.txt

# 恢复整个目录
git restore src/
```

:::

#### 从 HEAD 恢复到工作区

```bash
# 从 HEAD 提交恢复文件（撤销所有修改）
git restore --source=HEAD file.txt

# 等同于
git restore file.txt
```

#### 取消暂存的文件

```bash
# 取消暂存文件（从工作区恢复到暂存区）
git restore --staged file.txt

# 等同于旧命令
git reset HEAD file.txt
```

#### 同时恢复暂存区和工作区

```bash
# 同时恢复暂存区和工作区的文件
git restore --staged --worktree file.txt

# 或使用简写
git restore --both file.txt
```

### 高级用法

#### 从特定提交恢复

```bash
# 从指定提交恢复文件
git restore --source=a1b2c3d file.txt

# 从上次提交恢复文件
git restore --source=HEAD~1 file.txt

# 从其他分支恢复文件
git restore --source=develop file.txt
```

#### 交互式恢复

```bash
# 交互式恢复，逐块选择
git restore --patch file.txt
```

执行后会显示文件的每个修改块，你可以选择：
- `y` - 恢复此块
- `n` - 不恢复此块
- `q` - 退出
- `a` - 恢复剩余所有块
- `d` - 不恢复剩余所有块
- `s` - 分割此块
- `e` - 手动编辑此块

#### 恢复冲突文件

```bash
# 恢复冲突文件为我们的版本（当前分支）
git restore --ours file.txt

# 恢复冲突文件为他们的版本（合并的分支）
git restore --theirs file.txt

# 以特定样式显示冲突
git restore --conflict=diff3 file.txt
```

#### 恢复所有修改

```bash
# 恢复工作区所有修改
git restore .

# 取消所有暂存的文件
git restore --staged .

# 同时恢复工作区和暂存区
git restore --both .
```

## restore 与其他命令的对比

| 功能 | 旧命令 | 新命令 |
| --- | --- | --- |
| 撤销工作区修改 | `git checkout HEAD -- file.txt` | `git restore file.txt` |
| 取消暂存文件 | `git reset HEAD -- file.txt` | `git restore --staged file.txt` |
| 从特定提交恢复 | `git checkout a1b2c3d -- file.txt` | `git restore --source=a1b2c3d file.txt` |
| 切换分支 | `git checkout branch` | `git switch branch` |

## 常见问题

### Q: restore 和 checkout 有什么区别？

- `git restore` - 专门用于恢复文件，不涉及分支操作
- `git checkout` - 既可以切换分支，也可以恢复文件（功能更杂）

### Q: restore 和 reset 有什么区别？

- `git restore` - 专门用于恢复文件，可以指定源
- `git reset` - 主要用于移动 HEAD 指针，也可以取消暂存文件

### Q: 如何恢复被删除的文件？

可以使用 `git restore` 从 HEAD 提交恢复被删除的文件：

::: code-group

```bash [Mac/Linux]
# 恢复被删除的文件
git restore deleted-file.txt
```

```powershell [Windows]
# 恢复被删除的文件
git restore deleted-file.txt
```

:::

### Q: restore 可以恢复整个目录吗？

可以，使用目录路径作为参数：

```bash
# 恢复整个目录
git restore src/

# 恢复所有文件
git restore .
```

### Q: 如何使用 restore 解决合并冲突？

```bash
# 查看冲突文件
git status

# 恢复为当前分支的版本
git restore --ours conflicted-file.txt

# 或恢复为合并分支的版本
git restore --theirs conflicted-file.txt

# 标记冲突已解决
git add conflicted-file.txt
```

## 相关命令

- [git reset](/commands/undo/reset) - 移动 HEAD 指针，可取消暂存文件
- [git checkout](/commands/branch/checkout) - 切换分支或恢复文件
- [git switch](/commands/branch/switch) - 专门用于切换分支
- [git clean](/commands/undo/clean) - 清理未跟踪的文件