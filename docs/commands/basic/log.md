# git log

查看提交历史。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git log` 命令显示提交历史记录，按时间倒序排列。可以自定义输出格式、过滤条件和显示内容。

## 语法

```bash
git log [options] [<revision-range>] [[--] <path>...]
```

## 常用选项

### 输出格式

| 选项 | 说明 |
| --- | --- |
| `--oneline` | 每个提交显示一行 |
| `--graph` | 显示 ASCII 分支图 |
| `--decorate` | 显示引用名称（分支、标签） |
| `--all` | 显示所有分支 |
| `--pretty=<format>` | 自定义输出格式 |
| `--format=<format>` | 同 `--pretty` |
| `--abbrev-commit` | 显示简短的 commit ID |
| `--stat` | 显示文件更改统计 |
| `-p`, `--patch` | 显示每次提交的差异 |

### 过滤选项

| 选项 | 说明 |
| --- | --- |
| `-n <number>` | 限制显示数量 |
| `--since=<date>` | 指定开始日期 |
| `--until=<date>` | 指定结束日期 |
| `--author=<pattern>` | 按作者过滤 |
| `--committer=<pattern>` | 按提交者过滤 |
| `--grep=<pattern>` | 按提交信息过滤 |
| `-S <string>` | 查找添加/删除特定字符串的提交 |
| `-G <regex>` | 查找差异匹配正则的提交 |
| `--no-merges` | 排除合并提交 |
| `--merges` | 只显示合并提交 |

## 示例

### 基本用法

```bash
git log
```

输出示例：

```
commit a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0 (HEAD -> main)
Author: John Doe <john@example.com>
Date:   Mon Jan 15 10:30:00 2024 +0800

    feat: 添加用户登录功能

commit b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1
Author: Jane Smith <jane@example.com>
Date:   Sun Jan 14 15:20:00 2024 +0800

    fix: 修复首页样式问题
```

### 简洁输出

```bash
git log --oneline
```

输出：

```
a1b2c3d feat: 添加用户登录功能
b2c3d4e fix: 修复首页样式问题
c3d4e5f docs: 更新 README
```

### 图形化显示

```bash
git log --oneline --graph --all
```

输出：

```
*   e5f6g7h Merge branch 'feature'
|\
| * d4e5f6g feat: 新功能
| * c3d4e5f feat: 基础结构
|/
* b2c3d4e fix: 修复 bug
* a1b2c3d init: 初始化项目
```

推荐的完整命令：

```bash
git log --oneline --graph --all --decorate
```

### 限制数量

```bash
# 显示最近 5 条
git log -5
git log -n 5

# 显示最近 10 条，简洁格式
git log --oneline -10
```

### 按时间过滤

```bash
# 最近一周
git log --since="1 week ago"
git log --since="7 days ago"

# 指定日期范围
git log --since="2024-01-01" --until="2024-01-31"

# 昨天之前
git log --until="yesterday"

# 最近 2 小时
git log --since="2 hours ago"
```

### 按作者过滤

```bash
# 按作者名称
git log --author="John"

# 使用正则表达式
git log --author="john\|jane"

# 排除某作者
git log --perl-regexp --author='^(?!.*John).*$'
```

### 按提交信息过滤

```bash
# 搜索提交信息
git log --grep="bug"
git log --grep="fix" --grep="bug" --all-match

# 区分大小写
git log --grep="Bug"

# 不区分大小写
git log --grep="bug" -i
```

### 按文件过滤

```bash
# 查看特定文件的历史
git log -- src/main.js

# 查看多个文件
git log -- src/main.js src/utils.js

# 查看目录
git log -- src/
```

### 查看文件更改

```bash
# 显示更改统计
git log --stat

# 显示详细差异
git log -p

# 只显示文件名
git log --name-only

# 显示文件名和状态
git log --name-status
```

### 搜索代码更改

```bash
# 查找添加或删除 "TODO" 的提交
git log -S "TODO"

# 使用正则表达式
git log -G "function\s+\w+"

# 显示匹配的差异
git log -S "TODO" -p
```

### 自定义格式

```bash
# 使用预设格式
git log --pretty=short
git log --pretty=full
git log --pretty=fuller

# 自定义格式
git log --pretty=format:"%h - %an, %ar : %s"
```

格式占位符：

| 占位符 | 说明 |
| --- | --- |
| `%H` | 完整 commit hash |
| `%h` | 简短 commit hash |
| `%T` | 完整 tree hash |
| `%t` | 简短 tree hash |
| `%P` | 完整 parent hash |
| `%p` | 简短 parent hash |
| `%an` | 作者名称 |
| `%ae` | 作者邮箱 |
| `%ad` | 作者日期 |
| `%ar` | 作者日期（相对） |
| `%cn` | 提交者名称 |
| `%ce` | 提交者邮箱 |
| `%cd` | 提交日期 |
| `%cr` | 提交日期（相对） |
| `%s` | 提交信息标题 |
| `%b` | 提交信息正文 |
| `%d` | 引用（分支、标签） |

示例：

```bash
# 显示简短 hash、作者、相对时间和提交信息
git log --pretty=format:"%h %an %ar %s"

# 带颜色
git log --pretty=format:"%C(yellow)%h%Creset %C(blue)%an%Creset %C(green)%ar%Creset %s"
```

### 比较分支

```bash
# 查看 feature 分支有哪些提交不在 main 中
git log main..feature

# 查看 main 分支有哪些提交不在 feature 中
git log feature..main

# 查看两个分支的差异提交
git log main...feature
```

### 排除合并提交

```bash
git log --no-merges
```

### 只显示合并提交

```bash
git log --merges
```

## 常用别名

```bash
# 配置别名
git config --global alias.lg "log --oneline --graph --all --decorate"
git config --global alias.ll "log --pretty=format:'%C(yellow)%h%Creset %s %C(green)(%cr)%Creset %C(blue)<%an>%Creset' --abbrev-commit"

# 使用
git lg
git ll
```

## 常见问题

### Q: 如何查看某个文件的修改历史？

```bash
git log -p -- <file>
```

### Q: 如何找到删除某行代码的提交？

```bash
git log -S "被删除的代码" --all
```

### Q: 如何查看某人的所有提交？

```bash
git log --author="name" --all --oneline
```

### Q: 如何统计每个作者的提交数？

```bash
git shortlog -sn
```

### Q: log 输出太长怎么办？

使用 `--no-pager` 或管道到 `less`：

```bash
git --no-pager log --oneline -20
```

## 相关命令

- [git show](/commands/basic/show) - 查看提交详情
- [git diff](/commands/basic/diff) - 查看差异
- [git reflog](/commands/advanced/reflog) - 查看引用日志
- [git blame](/commands/basic/show) - 查看每行代码的作者
