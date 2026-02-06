# git show

显示各种类型的对象（提交、标签、树、blob）。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git show` 命令用于显示一个或多个对象（提交、标签、树或 blob）的详细信息。最常用于查看某个提交的详细内容和更改。

## 语法

```bash
git show [options] [<object>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--stat` | 显示更改统计 |
| `--name-only` | 只显示文件名 |
| `--name-status` | 显示文件名和状态 |
| `--oneline` | 单行显示提交信息 |
| `--pretty=<format>` | 自定义输出格式 |
| `-q`, `--quiet` | 不显示 diff |
| `--no-patch` | 同 `-q` |
| `-s` | 同 `-q` |

## 示例

### 显示最近的提交

```bash
git show
```

等同于 `git show HEAD`。

### 显示特定提交

```bash
# 使用完整 hash
git show a1b2c3d4e5f6

# 使用简短 hash
git show a1b2c3d

# 使用分支名
git show main
git show feature/login
```

### 显示相对提交

```bash
# 上一个提交
git show HEAD^
git show HEAD~1

# 前 3 个提交
git show HEAD~3
git show HEAD^^^

# 合并提交的第二个父提交
git show HEAD^2
```

### 只显示提交信息

```bash
# 不显示 diff
git show --no-patch
git show -s
git show --quiet
```

### 显示统计信息

```bash
git show --stat

# 显示统计和提交信息，不显示 diff
git show --stat --no-patch
```

### 显示特定文件在某次提交的内容

```bash
# 显示某个提交中的文件内容
git show HEAD:src/main.js

# 显示某个分支的文件
git show main:README.md

# 显示某次提交中文件的更改
git show HEAD -- src/main.js
```

### 显示标签

```bash
git show v1.0.0
```

对于附注标签，会显示标签信息和对应的提交。

### 显示多个对象

```bash
git show HEAD HEAD~1 HEAD~2
```

### 自定义格式

```bash
# 简洁格式
git show --pretty=short

# 自定义格式
git show --pretty=format:"%h - %s (%an, %ar)"
```

### 只显示更改的文件名

```bash
# 只显示文件名
git show --name-only

# 显示文件名和状态
git show --name-status
```

### 显示树对象

```bash
# 显示 HEAD 的目录树
git show HEAD^{tree}

# 显示特定目录
git show HEAD:src/
```

### 显示 blob 对象

```bash
# 显示文件内容
git show HEAD:package.json
```

## 常用场景

### 查看某次提交的改动

```bash
git show <commit>
```

### 查看某人最近的提交

```bash
git show $(git log --author="name" -1 --format="%H")
```

### 快速查看文件历史版本

```bash
# 查看 3 个版本前的文件内容
git show HEAD~3:src/main.js

# 保存到文件
git show HEAD~3:src/main.js > main.js.old
```

### 查看合并提交

```bash
# 显示合并引入的更改
git show <merge-commit>

# 查看合并的第一个父提交
git show <merge-commit>^1

# 查看合并的第二个父提交
git show <merge-commit>^2
```

## 输出格式

典型输出：

```
commit a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0 (HEAD -> main)
Author: John Doe <john@example.com>
Date:   Mon Jan 15 10:30:00 2024 +0800

    feat: 添加用户登录功能

diff --git a/src/auth.js b/src/auth.js
new file mode 100644
index 0000000..abc1234
--- /dev/null
+++ b/src/auth.js
@@ -0,0 +1,10 @@
+function login(username, password) {
+  // 登录逻辑
+}
```

## 常见问题

### Q: show 和 log 有什么区别？

- `git show`：显示单个对象的详细信息，包括 diff
- `git log`：显示提交历史列表

### Q: show 和 diff 有什么区别？

- `git show <commit>`：显示某次提交的更改
- `git diff <commit1> <commit2>`：比较两个提交之间的差异

### Q: 如何只看某次提交中特定文件的更改？

```bash
git show <commit> -- path/to/file
```

### Q: 如何查看二进制文件？

```bash
# 导出文件
git show <commit>:path/to/image.png > image.png
```

## 相关命令

- [git log](/commands/basic/log) - 查看提交历史
- [git diff](/commands/basic/diff) - 比较差异
- [git cat-file](/commands/basic/show) - 底层命令，查看对象
