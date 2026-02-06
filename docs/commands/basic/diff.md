# git diff

显示文件之间的差异。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git diff` 命令用于显示工作目录、暂存区和提交之间的差异。是代码审查和变更追踪的重要工具。

## 语法

```bash
git diff [options] [<commit>] [--] [<path>...]
git diff [options] <commit> <commit> [--] [<path>...]
git diff [options] --cached [<commit>] [--] [<path>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--staged`, `--cached` | 比较暂存区与最近提交 |
| `--stat` | 显示统计信息 |
| `--name-only` | 只显示文件名 |
| `--name-status` | 显示文件名和状态 |
| `-w`, `--ignore-all-space` | 忽略所有空白变化 |
| `-b`, `--ignore-space-change` | 忽略空白数量变化 |
| `--color-words` | 按单词显示差异 |
| `--word-diff` | 行内差异显示 |
| `--no-index` | 比较非 Git 文件 |
| `-U<n>`, `--unified=<n>` | 显示 n 行上下文 |

## 示例

### 工作目录 vs 暂存区

查看未暂存的更改：

```bash
git diff
```

### 暂存区 vs 最近提交

查看已暂存但未提交的更改：

```bash
git diff --staged
git diff --cached  # 同上
```

### 工作目录 vs 最近提交

查看所有未提交的更改：

```bash
git diff HEAD
```

### 比较两个提交

```bash
# 比较两个提交
git diff abc123 def456

# 使用分支名
git diff main feature

# 比较最近两次提交
git diff HEAD~1 HEAD
git diff HEAD^ HEAD
```

### 比较特定文件

```bash
# 单个文件
git diff -- src/main.js

# 多个文件
git diff -- src/main.js src/utils.js

# 目录
git diff -- src/
```

### 比较分支

```bash
# feature 相对于 main 的更改
git diff main..feature

# 查看 feature 分支从 main 分出后的更改
git diff main...feature
```

::: tip `..` 和 `...` 的区别
- `main..feature`：feature 中有但 main 中没有的更改
- `main...feature`：feature 从 main 分出后的所有更改
:::

### 显示统计信息

```bash
# 简要统计
git diff --stat

# 更详细的统计
git diff --stat --summary
```

输出示例：

```
 src/main.js   | 10 +++++-----
 src/utils.js  |  5 +++++
 2 files changed, 10 insertions(+), 5 deletions(-)
```

### 只显示文件名

```bash
# 只显示文件名
git diff --name-only

# 显示文件名和状态
git diff --name-status
```

状态标记：

| 标记 | 说明 |
| --- | --- |
| `A` | 添加 |
| `D` | 删除 |
| `M` | 修改 |
| `R` | 重命名 |
| `C` | 复制 |

### 忽略空白

```bash
# 忽略所有空白变化
git diff -w
git diff --ignore-all-space

# 忽略行尾空白
git diff --ignore-space-at-eol

# 忽略空白数量变化
git diff -b
git diff --ignore-space-change
```

### 按单词显示差异

```bash
# 彩色单词差异
git diff --color-words

# 自定义单词边界（正则）
git diff --color-words='[^[:space:]]+'

# 行内差异
git diff --word-diff
git diff --word-diff=color
```

### 显示更多上下文

```bash
# 显示 10 行上下文（默认 3 行）
git diff -U10
git diff --unified=10
```

### 比较非 Git 文件

```bash
git diff --no-index file1.txt file2.txt
```

### 检查空白问题

```bash
git diff --check
```

这会标记出空白问题，如行尾空格、混合使用空格和 Tab。

### 外部 diff 工具

```bash
# 使用配置的 diff 工具
git difftool

# 使用特定工具
git difftool --tool=vimdiff
```

配置默认 diff 工具：

```bash
git config --global diff.tool vscode
git config --global difftool.vscode.cmd 'code --wait --diff $LOCAL $REMOTE'
```

## 输出格式详解

```diff
diff --git a/file.txt b/file.txt
index abc123..def456 100644
--- a/file.txt
+++ b/file.txt
@@ -1,5 +1,6 @@
 第一行
 第二行
-旧的第三行
+新的第三行
+新增的第四行
 第五行
```

| 部分 | 说明 |
| --- | --- |
| `diff --git a/... b/...` | 比较的文件 |
| `index abc123..def456` | blob 对象的 hash |
| `--- a/file.txt` | 原文件 |
| `+++ b/file.txt` | 新文件 |
| `@@ -1,5 +1,6 @@` | 位置标记：原文件第1行起5行，新文件第1行起6行 |
| ` ` (空格) | 未变化的行 |
| `-` | 删除的行 |
| `+` | 添加的行 |

## 在脚本中使用

### 检查是否有差异

```bash
# 检查是否有未暂存的更改
if git diff --quiet; then
    echo "没有未暂存的更改"
else
    echo "有未暂存的更改"
fi
```

### 获取更改的文件列表

```bash
# 未暂存的更改
git diff --name-only

# 已暂存的更改
git diff --staged --name-only

# 两个分支之间
git diff --name-only main..feature
```

## 常见问题

### Q: 如何比较远程分支？

```bash
# 先获取远程更新
git fetch origin

# 比较本地和远程
git diff main origin/main
```

### Q: 如何生成 patch 文件？

```bash
git diff > changes.patch

# 应用 patch
git apply changes.patch
```

### Q: 如何忽略特定文件的差异？

```bash
git diff -- ':!*.lock' ':!package-lock.json'
```

### Q: 二进制文件如何处理？

Git 默认不显示二进制文件差异。可以配置：

```bash
# 在 .gitattributes 中配置
*.png diff=exif
```

## 相关命令

- [git status](/commands/basic/status) - 查看状态
- [git log](/commands/basic/log) - 查看提交历史
- [git show](/commands/basic/show) - 查看提交详情
- [git add](/commands/basic/add) - 添加到暂存区
