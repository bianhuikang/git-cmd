# git add

将文件更改添加到暂存区（Stage）。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git add` 命令将工作目录中的更改添加到暂存区，为下一次提交做准备。暂存区是工作目录和仓库历史之间的缓冲区。

```
工作目录 --[git add]--> 暂存区 --[git commit]--> 仓库
```

## 语法

```bash
git add [options] [<pathspec>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `<pathspec>` | 文件或目录路径 |
| `-A`, `--all` | 添加所有更改（新增、修改、删除） |
| `.` | 添加当前目录及子目录的所有更改 |
| `-u`, `--update` | 只添加已跟踪文件的修改和删除 |
| `-p`, `--patch` | 交互式选择要暂存的代码块 |
| `-i`, `--interactive` | 交互模式 |
| `-n`, `--dry-run` | 模拟运行，不实际添加 |
| `-f`, `--force` | 强制添加被忽略的文件 |
| `-v`, `--verbose` | 显示详细信息 |

## 示例

### 添加单个文件

```bash
git add README.md
```

### 添加多个文件

```bash
git add file1.txt file2.txt file3.txt
```

### 添加目录

```bash
# 添加整个目录
git add src/

# 添加多个目录
git add src/ docs/ tests/
```

### 添加所有更改

```bash
# 添加所有更改（推荐）
git add -A
git add --all

# 添加当前目录下的所有更改
git add .
```

::: warning `-A` 和 `.` 的区别
- `git add -A`：添加整个仓库的所有更改
- `git add .`：只添加当前目录及子目录的更改

在仓库根目录执行时效果相同，但在子目录中有区别。
:::

### 只添加已跟踪文件

不添加新文件，只添加修改和删除：

```bash
git add -u
git add --update
```

### 使用通配符

```bash
# 添加所有 .js 文件
git add *.js

# 添加 src 目录下所有 .ts 文件
git add src/*.ts

# 添加所有 .css 和 .scss 文件
git add *.css *.scss
```

### 交互式暂存 (patch 模式)

选择性地暂存文件中的部分更改：

```bash
git add -p
git add --patch
```

交互选项：

| 选项 | 说明 |
| --- | --- |
| `y` | 暂存当前代码块 |
| `n` | 不暂存当前代码块 |
| `s` | 将当前代码块拆分成更小的块 |
| `e` | 手动编辑当前代码块 |
| `q` | 退出，不暂存剩余代码块 |
| `a` | 暂存当前文件的所有剩余代码块 |
| `d` | 不暂存当前文件的所有剩余代码块 |
| `?` | 显示帮助 |

示例场景：

```bash
# 对特定文件使用 patch 模式
git add -p src/main.js
```

### 强制添加被忽略的文件

```bash
# .gitignore 中忽略了 build/，但需要添加某个文件
git add -f build/important.txt
```

### 模拟运行

查看哪些文件会被添加，但不实际执行：

```bash
git add -n .
git add --dry-run .
```

## Git 文件状态

`git add` 影响文件的状态转换：

```
未跟踪 (Untracked) --[git add]--> 已暂存 (Staged)
已修改 (Modified)  --[git add]--> 已暂存 (Staged)
已删除 (Deleted)   --[git add]--> 暂存删除
```

使用 `git status` 查看状态：

```bash
git status

# 简短格式
git status -s
```

状态标记说明：

| 标记 | 说明 |
| --- | --- |
| `A` | 新添加到暂存区 |
| `M` | 已修改 |
| `D` | 已删除 |
| `??` | 未跟踪 |

## 撤销 git add

### 取消暂存单个文件

```bash
# Git 2.23+（推荐）
git restore --staged file.txt

# 旧版本
git reset HEAD file.txt
```

### 取消暂存所有文件

```bash
# Git 2.23+（推荐）
git restore --staged .

# 旧版本
git reset HEAD
```

## .gitignore 文件

配置要忽略的文件和目录：

```gitignore
# 忽略所有 .log 文件
*.log

# 忽略 node_modules 目录
node_modules/

# 忽略 build 目录
build/
dist/

# 但不忽略 dist/.gitkeep
!dist/.gitkeep

# 忽略所有 .env 文件
.env*

# 只忽略根目录的 TODO 文件
/TODO
```

## 常见问题

### Q: `git add .` 和 `git add -A` 有什么区别？

| 命令 | 新文件 | 修改文件 | 删除文件 | 作用范围 |
| --- | --- | --- | --- | --- |
| `git add -A` | ✅ | ✅ | ✅ | 整个仓库 |
| `git add .` | ✅ | ✅ | ✅ | 当前目录及子目录 |
| `git add -u` | ❌ | ✅ | ✅ | 已跟踪文件 |

### Q: 如何添加空目录？

Git 不跟踪空目录。解决方法是在目录中添加占位文件：

```bash
mkdir empty-dir
touch empty-dir/.gitkeep
git add empty-dir/.gitkeep
```

### Q: 如何查看已暂存的更改？

```bash
# 查看暂存区与上次提交的差异
git diff --staged
git diff --cached  # 同上
```

### Q: 为什么文件没有被添加？

1. 检查 `.gitignore` 是否忽略了该文件
2. 使用 `git check-ignore -v <file>` 检查忽略规则
3. 使用 `git add -f <file>` 强制添加

## 相关命令

- [git status](/commands/basic/status) - 查看状态
- [git commit](/commands/basic/commit) - 提交更改
- [git diff](/commands/basic/diff) - 查看差异
- [git restore](/commands/undo/restore) - 恢复文件
- [git reset](/commands/undo/reset) - 重置更改
