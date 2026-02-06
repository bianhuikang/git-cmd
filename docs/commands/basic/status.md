# git status

显示工作目录和暂存区的状态。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git status` 命令显示工作目录和暂存区的状态，包括：
- 哪些文件已修改但未暂存
- 哪些文件已暂存等待提交
- 哪些文件未被跟踪
- 当前分支信息

## 语法

```bash
git status [options] [--] [<pathspec>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-s`, `--short` | 简短格式输出 |
| `-b`, `--branch` | 显示分支信息（配合 -s 使用） |
| `--porcelain` | 机器可读格式 |
| `-v`, `--verbose` | 显示已暂存更改的详细差异 |
| `-u[<mode>]`, `--untracked-files[=<mode>]` | 显示未跟踪文件 |
| `--ignored` | 显示被忽略的文件 |
| `--long` | 详细格式输出（默认） |

## 示例

### 基本用法

```bash
git status
```

输出示例：

```
On branch main
Your branch is up to date with 'origin/main'.

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        modified:   src/index.js

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   README.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        new-file.txt
```

### 简短格式

```bash
git status -s
git status --short
```

输出示例：

```
M  src/index.js
 M README.md
?? new-file.txt
```

简短格式标记说明：

| 标记 | 含义 |
| --- | --- |
| `??` | 未跟踪文件 |
| `A` | 新添加的文件 |
| `M` | 已修改的文件 |
| `D` | 已删除的文件 |
| `R` | 重命名的文件 |
| `C` | 复制的文件 |
| `U` | 更新但未合并 |

状态有两列：
- 第一列：暂存区状态
- 第二列：工作目录状态

示例：

| 输出 | 含义 |
| --- | --- |
| `M ` | 已暂存的修改 |
| ` M` | 未暂存的修改 |
| `MM` | 暂存后又有修改 |
| `A ` | 新添加到暂存区 |
| `AM` | 新添加后又有修改 |
| ` D` | 工作目录中删除 |
| `D ` | 从暂存区删除 |

### 显示分支信息

```bash
git status -sb
```

输出：

```
## main...origin/main
M  src/index.js
 M README.md
```

### 显示详细差异

```bash
git status -v
```

这会显示已暂存更改的 diff。

```bash
git status -vv
```

显示已暂存和未暂存更改的 diff。

### 控制未跟踪文件显示

```bash
# 不显示未跟踪文件
git status -u no
git status --untracked-files=no

# 只显示未跟踪目录（默认）
git status -u normal

# 显示所有未跟踪文件
git status -u all
git status --untracked-files=all
```

### 显示被忽略的文件

```bash
git status --ignored
```

### 机器可读格式

用于脚本处理：

```bash
git status --porcelain
```

输出格式固定，不受语言和配置影响：

```
M  src/index.js
 M README.md
?? new-file.txt
```

指定版本：

```bash
git status --porcelain=v2
```

### 检查特定路径

```bash
git status src/
git status *.js
```

## 状态解读

### 文件生命周期

```
未跟踪 (Untracked)
     |
     v (git add)
已暂存 (Staged)
     |
     v (git commit)
已提交 (Committed/Unmodified)
     |
     v (编辑文件)
已修改 (Modified)
     |
     v (git add)
已暂存 (Staged)
     |
     v (git commit)
已提交 (Committed)
```

### 工作区状态

| 状态 | 说明 |
| --- | --- |
| Changes to be committed | 已暂存，等待提交 |
| Changes not staged for commit | 已修改，未暂存 |
| Untracked files | 新文件，未跟踪 |

### 分支状态

```bash
# 领先远程 2 个提交
Your branch is ahead of 'origin/main' by 2 commits.

# 落后远程 3 个提交
Your branch is behind 'origin/main' by 3 commits.

# 分叉
Your branch and 'origin/main' have diverged,
and have 2 and 3 different commits each, respectively.
```

## 在脚本中使用

### 检查是否有更改

```bash
# 检查工作目录是否干净
if [ -z "$(git status --porcelain)" ]; then
    echo "工作目录干净"
else
    echo "有未提交的更改"
fi
```

### 获取更改的文件列表

```bash
# 获取已修改的文件
git status --porcelain | grep '^ M' | cut -c4-

# 获取未跟踪的文件
git status --porcelain | grep '^??' | cut -c4-
```

## 常见问题

### Q: 如何忽略某些文件的状态？

使用 `.gitignore` 文件：

```bash
echo "*.log" >> .gitignore
echo "node_modules/" >> .gitignore
```

### Q: 如何临时忽略已跟踪文件的更改？

```bash
# 忽略
git update-index --assume-unchanged <file>

# 取消忽略
git update-index --no-assume-unchanged <file>
```

### Q: status 显示文件有更改，但内容没变？

可能是行尾符问题（Windows 常见）：

```bash
# 查看差异
git diff

# 配置自动转换
git config --global core.autocrlf true  # Windows
git config --global core.autocrlf input # Mac/Linux
```

### Q: 如何快速查看分支状态？

```bash
git status -sb
```

或配置别名：

```bash
git config --global alias.st "status -sb"
git st
```

## 相关命令

- [git diff](/commands/basic/diff) - 查看详细差异
- [git add](/commands/basic/add) - 添加文件到暂存区
- [git commit](/commands/basic/commit) - 提交更改
- [git restore](/commands/undo/restore) - 恢复文件
