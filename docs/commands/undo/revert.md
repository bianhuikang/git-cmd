# git revert

创建一个新提交来撤销指定提交的更改，保留分支历史的完整性。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git revert` 命令用于撤销之前的提交，但与 `git reset` 不同，它通过创建一个新的提交来实现撤销，而不是修改分支历史。这使得 `git revert` 特别适用于撤销已经推送到远程仓库的提交，因为它不会破坏他人的工作。

## 语法

```bash
git revert [<options>] <commit>...
git revert [<options>] -m parent-number <commit>
git revert --continue | --skip | --abort
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-e, --edit` | 编辑提交信息（默认） |
| `-m <parent-number>` | 指定合并提交的父提交编号（1 或 2） |
| `--no-edit` | 使用默认提交信息，不打开编辑器 |
| `--no-verify` | 跳过 pre-commit 和 commit-msg 钩子 |
| `-n, --no-commit` | 撤销更改但不创建提交，可用于批量撤销 |
| `-S, --gpg-sign[=<key-id>]` | 使用 GPG 签名提交 |
| `--continue` | 解决冲突后继续 revert 操作 |
| `--skip` | 跳过当前 revert 操作 |
| `--abort` | 中止 revert 操作 |
| `-q, --quiet` | 静默模式，减少输出信息 |
| `-v, --verbose` | 详细模式，显示更多信息 |

## 示例

### 基本用法

#### 撤销单个提交

::: code-group

```bash [Mac/Linux]
# 撤销指定提交
git revert a1b2c3d

# 撤销最后一次提交
git revert HEAD

# 撤销倒数第二次提交
git revert HEAD~1
```

```powershell [Windows]
# 撤销指定提交
git revert a1b2c3d

# 撤销最后一次提交
git revert HEAD

# 撤销倒数第二次提交
git revert HEAD~1
```

:::

执行后会打开编辑器让你编辑撤销提交的信息，默认信息会包含被撤销的提交信息。

#### 撤销多个连续提交

```bash
# 撤销从 HEAD~2 到 HEAD 的所有提交（包括两者）
git revert HEAD~2..HEAD

# 撤销从提交 A 到提交 B 的所有提交（不包括 A，包括 B）
git revert A..B
```

#### 撤销多个不连续提交

```bash
# 撤销多个不连续的提交
git revert A B C
```

### 撤销合并提交

合并提交有多个父提交，需要使用 `-m` 选项指定要保留的父提交：

```bash
# 查看合并提交的父提交
git show --pretty=format:"%P" <merge-commit>

# 保留第一个父提交的历史（通常是主分支）
git revert -m 1 <merge-commit>

# 保留第二个父提交的历史（通常是特性分支）
git revert -m 2 <merge-commit>
```

### 批量撤销但不立即提交

```bash
# 撤销多个提交但不创建新提交
git revert -n HEAD~3..HEAD

# 查看更改
git status

# 手动创建一个综合的撤销提交
git commit -m "Revert multiple commits"
```

### 使用默认提交信息

```bash
# 撤销提交并使用默认提交信息
git revert --no-edit HEAD
```

### 解决 revert 冲突

当 revert 操作遇到冲突时：

::: code-group

```bash [Mac/Linux]
# 1. 查看冲突文件
git status

# 2. 手动编辑冲突文件，解决冲突

# 3. 标记冲突已解决
git add .

# 4. 继续 revert 操作
git revert --continue

# 或者中止 revert 操作
git revert --abort
```

```powershell [Windows]
# 1. 查看冲突文件
git status

# 2. 手动编辑冲突文件，解决冲突

# 3. 标记冲突已解决
git add .

# 4. 继续 revert 操作
git revert --continue

# 或者中止 revert 操作
git revert --abort
```

:::

## reset 与 revert 的对比

| 特性 | `git reset` | `git revert` |
| --- | --- | --- |
| 操作方式 | 修改分支历史 | 创建新提交 |
| 历史记录 | 不保留被撤销的提交 | 保留被撤销的提交 |
| 适用场景 | 本地未推送的提交 | 已推送的远程提交 |
| 对他人影响 | 可能破坏他人工作 | 无影响 |
| 操作复杂度 | 简单 | 可能产生冲突 |

## 常见问题

### Q: revert 会删除被撤销的提交吗？

不会。`git revert` 只是创建一个新提交来抵消之前提交的更改，被撤销的提交仍然存在于历史记录中。

### Q: 如何撤销一个 revert 操作？

可以再次使用 `git revert` 撤销 revert 提交：

```bash
# 假设 revert 提交的哈希是 R
git revert R
```

### Q: revert 与 reset 哪个更安全？

对于已推送到远程仓库的提交，`git revert` 更安全，因为它不会修改历史记录。对于本地未推送的提交，`git reset` 更简单直接。

### Q: 为什么 revert 合并提交时需要指定父提交？

合并提交有多个父提交，Git 需要知道撤销时应该回到哪个父分支的状态。

### Q: revert 会影响后续的提交吗？

不会。`git revert` 只撤销指定提交的更改，不会影响后续的提交。

## 相关命令

- [git reset](/commands/undo/reset) - 移动 HEAD 指针，可修改历史记录
- [git restore](/commands/undo/restore) - 恢复工作区或暂存区文件
- [git cherry-pick](/commands/advanced/cherry-pick) - 应用指定提交的更改
- [git commit](/commands/basic/commit) - 创建新提交