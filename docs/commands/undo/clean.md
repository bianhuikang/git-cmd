# git clean

清理工作区中未跟踪的文件和目录，保持工作区的整洁。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git clean` 命令用于删除工作区中未跟踪的文件和目录，这些文件通常是编译产物、临时文件或其他不需要版本控制的文件。与 `git reset` 和 `git restore` 不同，`git clean` 只影响未跟踪的文件，不会影响已跟踪的文件。

## 语法

```bash
git clean [-d] [-f] [-i] [-n] [-q] [-e <pattern>] [-x | -X] [--] <pathspec>...
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-d` | 同时清理未跟踪的目录 |
| `-f, --force` | 强制清理，跳过安全检查 |
| `-i, --interactive` | 交互式清理，逐文件选择 |
| `-n, --dry-run` | 模拟清理，显示会被删除的文件但不实际删除 |
| `-q, --quiet` | 静默模式，只显示错误信息 |
| `-e <pattern>, --exclude=<pattern>` | 排除指定模式的文件 |
| `-x` | 同时清理被 `.gitignore` 忽略的文件 |
| `-X` | 只清理被 `.gitignore` 忽略的文件 |
| `--` | 分隔选项和路径参数 |
| `<pathspec>` | 指定要清理的路径 |

## 示例

### 基本用法

#### 查看会被清理的文件（模拟清理）

::: code-group

```bash [Mac/Linux]
# 查看会被清理的文件（默认只清理文件，不清理目录）
git clean -n

# 查看会被清理的文件和目录
git clean -dn

# 查看包括被 .gitignore 忽略的文件
git clean -dnx
```

```powershell [Windows]
# 查看会被清理的文件（默认只清理文件，不清理目录）
git clean -n

# 查看会被清理的文件和目录
git clean -dn

# 查看包括被 .gitignore 忽略的文件
git clean -dnx
```

:::

#### 强制清理文件和目录

::: code-group

```bash [Mac/Linux]
# 强制清理文件和目录
git clean -df

# 强制清理所有未跟踪的文件（包括被 .gitignore 忽略的）
git clean -dfx

# 只清理被 .gitignore 忽略的文件
git clean -dfX
```

```powershell [Windows]
# 强制清理文件和目录
git clean -df

# 强制清理所有未跟踪的文件（包括被 .gitignore 忽略的）
git clean -dfx

# 只清理被 .gitignore 忽略的文件
git clean -dfX
```

:::

::: warning 注意
`git clean` 会永久删除文件，操作前请确认备份重要内容。使用 `-n` 选项先查看会被删除的文件，确保不会误删重要文件。
:::

### 高级用法

#### 交互式清理

```bash
# 交互式清理，逐文件选择
git clean -di
```

执行后会显示每个未跟踪的文件，你可以选择：
- `y` - 删除此文件
- `n` - 不删除此文件
- `q` - 退出
- `a` - 删除剩余所有文件
- `d` - 不删除剩余所有文件
- `s` - 显示简短信息

#### 排除指定文件

```bash
# 清理时排除特定文件
git clean -df --exclude=*.log --exclude=build/

# 使用 .gitignore 格式的排除文件
git clean -df --exclude-from=.gitignore
```

#### 清理特定目录

```bash
# 只清理指定目录
git clean -df src/

# 清理多个目录
git clean -df src/ test/
```

#### 结合其他命令使用

```bash
# 先重置到指定状态，然后清理未跟踪的文件
git reset --hard HEAD
git clean -df

# 等同于
git reset --hard HEAD && git clean -df
```

## 安全使用建议

1. **始终先使用 `-n` 查看**：在实际清理前，先使用 `-n` 选项查看会被删除的文件
2. **使用交互式模式**：对于重要操作，使用 `-i` 选项交互式选择要删除的文件
3. **谨慎使用 `-x` 选项**：该选项会删除被 `.gitignore` 忽略的文件，可能包括重要的构建产物
4. **结合 `.gitignore`**：合理配置 `.gitignore` 文件，避免不必要的文件被跟踪

## 常见问题

### Q: clean 和 reset 有什么区别？

- `git clean`：删除未跟踪的文件和目录
- `git reset`：移动 HEAD 指针，可用于撤销提交或修改暂存区

### Q: clean 和 checkout 有什么区别？

- `git clean`：删除未跟踪的文件
- `git checkout`：恢复已跟踪文件的状态或切换分支

### Q: 如何恢复被 clean 删除的文件？

如果文件未被跟踪且已被 `git clean` 删除，Git 无法恢复这些文件。你需要从备份中恢复，或使用文件恢复工具。

### Q: clean 会删除已修改的文件吗？

不会。`git clean` 只删除未跟踪的文件，不会影响已跟踪的文件（无论是否有修改）。

### Q: 如何清理所有未提交的更改？

结合 `git reset` 和 `git clean`：

::: code-group

```bash [Mac/Linux]
# 撤销所有修改并清理未跟踪的文件
git reset --hard HEAD
git clean -df
```

```powershell [Windows]
# 撤销所有修改并清理未跟踪的文件
git reset --hard HEAD
git clean -df
```

:::

## 相关命令

- [git reset](/commands/undo/reset) - 移动 HEAD 指针，可撤销提交
- [git restore](/commands/undo/restore) - 恢复工作区或暂存区文件
- [git status](/commands/basic/status) - 查看工作区状态
- [git add](/commands/basic/add) - 添加文件到暂存区