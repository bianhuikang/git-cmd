# git commit

将暂存区的更改提交到仓库历史。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git commit` 命令将暂存区中的更改记录到仓库历史中。每次提交都会创建一个快照，包含作者信息、时间戳和提交信息。

## 语法

```bash
git commit [options] [--] [<pathspec>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-m <message>` | 指定提交信息 |
| `-a`, `--all` | 自动暂存所有已跟踪文件的更改 |
| `--amend` | 修改最近一次提交 |
| `-v`, `--verbose` | 在编辑器中显示差异 |
| `--no-edit` | 使用上次提交信息（配合 --amend） |
| `--allow-empty` | 允许空提交 |
| `--allow-empty-message` | 允许空提交信息 |
| `-S`, `--gpg-sign` | GPG 签名提交 |
| `--date=<date>` | 指定提交日期 |
| `--author=<author>` | 指定作者 |
| `-n`, `--no-verify` | 跳过 pre-commit 和 commit-msg 钩子 |
| `--dry-run` | 模拟运行 |

## 示例

### 基本提交

```bash
# 先添加文件到暂存区
git add .

# 提交
git commit -m "添加新功能"
```

### 多行提交信息

使用多个 `-m` 参数：

```bash
git commit -m "标题：简短描述" -m "详细说明第一段" -m "详细说明第二段"
```

或者使用编辑器（不带 `-m`）：

```bash
git commit
```

::: tip 配置默认编辑器
```bash
# 使用 VS Code
git config --global core.editor "code --wait"

# 使用 Vim
git config --global core.editor "vim"

# 使用 Nano
git config --global core.editor "nano"
```
:::

### 快捷提交（跳过 git add）

自动暂存所有已跟踪文件的修改：

```bash
git commit -a -m "修复 bug"

# 简写
git commit -am "修复 bug"
```

::: warning 注意
`-a` 不会添加新文件（untracked），新文件仍需手动 `git add`。
:::

### 修改最近一次提交

修改提交信息：

```bash
git commit --amend -m "新的提交信息"
```

添加遗漏的文件：

```bash
git add forgotten-file.txt
git commit --amend --no-edit
```

::: danger 警告
不要修改已推送到远程的提交！这会导致历史不一致。
:::

### 指定作者

```bash
git commit -m "修复问题" --author="John Doe <john@example.com>"
```

### 指定日期

```bash
# ISO 8601 格式
git commit -m "历史提交" --date="2024-01-15T10:30:00"

# RFC 2822 格式
git commit -m "历史提交" --date="Mon, 15 Jan 2024 10:30:00 +0800"
```

### 空提交

创建不包含文件更改的提交（用于触发 CI/CD）：

```bash
git commit --allow-empty -m "触发构建"
```

### 跳过钩子

跳过 pre-commit 和 commit-msg 钩子：

```bash
git commit -m "紧急修复" --no-verify
git commit -m "紧急修复" -n
```

### GPG 签名提交

```bash
# 签名提交
git commit -S -m "签名的提交"

# 配置默认签名
git config --global commit.gpgsign true
```

### 交互式提交

提交部分更改：

```bash
# 先使用 patch 模式选择要暂存的内容
git add -p

# 然后提交
git commit -m "部分更改"
```

## 提交信息规范

### Conventional Commits 规范

推荐格式：

```
<type>(<scope>): <subject>

<body>

<footer>
```

类型（type）：

| 类型 | 说明 |
| --- | --- |
| `feat` | 新功能 |
| `fix` | Bug 修复 |
| `docs` | 文档更新 |
| `style` | 代码格式（不影响代码运行） |
| `refactor` | 重构（既不是新功能也不是修复） |
| `perf` | 性能优化 |
| `test` | 测试相关 |
| `chore` | 构建过程或辅助工具变动 |
| `ci` | CI 配置更改 |
| `build` | 构建系统或外部依赖更改 |

示例：

```bash
git commit -m "feat(auth): 添加用户登录功能"
git commit -m "fix(api): 修复请求超时问题"
git commit -m "docs: 更新 README 安装说明"
```

### 好的提交信息

✅ 好的例子：

```
feat(user): 添加用户注册邮箱验证功能

- 发送验证邮件到用户邮箱
- 添加验证链接有效期检查
- 验证成功后激活账户

Closes #123
```

❌ 不好的例子：

```
修改了一些东西
```

```
fix bug
```

## 提交模板

创建提交模板文件 `~/.gitmessage`：

```
# <type>(<scope>): <subject>
# |<----  不超过50个字符  ---->|

# 正文：解释是什么和为什么，而不是怎么做
# |<----   每行不超过72个字符   ---->|

# 页脚：相关issue、Breaking changes等
# Closes #123
# BREAKING CHANGE: 描述

# type: feat, fix, docs, style, refactor, perf, test, chore
```

配置模板：

```bash
git config --global commit.template ~/.gitmessage
```

## 常见问题

### Q: 如何撤销最近一次提交？

```bash
# 保留更改在工作目录
git reset --soft HEAD~1

# 保留更改在工作目录（取消暂存）
git reset HEAD~1
git reset --mixed HEAD~1

# 完全丢弃更改
git reset --hard HEAD~1
```

### Q: 如何修改历史提交？

使用交互式 rebase：

```bash
# 修改最近 3 次提交
git rebase -i HEAD~3
```

### Q: 如何查看提交历史？

```bash
git log
git log --oneline
git log --graph --oneline --all
```

### Q: 提交后发现分支错误怎么办？

```bash
# 创建正确的分支保存提交
git branch correct-branch

# 重置当前分支
git reset --hard HEAD~1

# 切换到正确分支
git checkout correct-branch
```

### Q: 如何拆分一个提交？

```bash
# 回到要拆分的提交之前
git rebase -i HEAD~3

# 将要拆分的提交标记为 edit
# 然后执行
git reset HEAD~1
git add file1.txt
git commit -m "第一部分"
git add file2.txt
git commit -m "第二部分"
git rebase --continue
```

## 相关命令

- [git add](/commands/basic/add) - 添加文件到暂存区
- [git status](/commands/basic/status) - 查看状态
- [git log](/commands/basic/log) - 查看提交历史
- [git reset](/commands/undo/reset) - 重置提交
- [git revert](/commands/undo/revert) - 撤销提交
