# git cherry-pick

应用指定提交的更改到当前分支，允许你选择性地合并单个提交。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git cherry-pick` 命令用于将单个或多个提交的更改应用到当前分支。与 `git merge` 不同，它不会合并整个分支的历史，而是只应用指定提交的更改，这使得你可以选择性地引入特定提交的功能或修复。

## 语法

```bash
git cherry-pick [--edit] [-n] [-m <parent-number>] [-s] [-x] [--ff] [-S[<keyid>]] <commit>...
git cherry-pick --continue
git cherry-pick --quit
git cherry-pick --abort
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-e, --edit` | 编辑提交信息 |
| `-n, --no-commit` | 应用更改但不创建提交 |
| `-m <parent-number>` | 指定合并提交的父提交编号（1 或 2） |
| `-s, --signoff` | 添加 Signed-off-by 行 |
| `-x` | 在提交信息中添加 "cherry picked from commit..." 行 |
| `--ff` | 如果可能，执行快进合并 |
| `-S[<keyid>], --gpg-sign[=<keyid>]` | 使用 GPG 签名提交 |
| `--continue` | 解决冲突后继续 cherry-pick 操作 |
| `--quit` | 退出 cherry-pick 操作 |
| `--abort` | 中止 cherry-pick 操作 |
| `-q, --quiet` | 静默模式，减少输出信息 |
| `-v, --verbose` | 详细模式，显示更多信息 |
| `<commit>` | 要 cherry-pick 的提交哈希 |

## 示例

### 基本用法

#### 应用单个提交

::: code-group

```bash [Mac/Linux]
# 应用单个提交
git cherry-pick a1b2c3d

# 应用多个提交
git cherry-pick a1b2c3d e4f5g6h

# 应用连续的多个提交
git cherry-pick a1b2c3d..e4f5g6h
```

```powershell [Windows]
# 应用单个提交
git cherry-pick a1b2c3d

# 应用多个提交
git cherry-pick a1b2c3d e4f5g6h

# 应用连续的多个提交
git cherry-pick a1b2c3d..e4f5g6h
```

:::

#### 应用提交但不创建提交

```bash
# 应用提交但不创建提交，可用于批量处理
git cherry-pick -n a1b2c3d

# 查看更改
git status

# 手动创建提交
git commit -m "应用多个修复"
```

#### 编辑提交信息

```bash
# 应用提交并编辑提交信息
git cherry-pick -e a1b2c3d
```

#### 保留原提交信息的引用

```bash
# 应用提交并在提交信息中添加原提交的引用
git cherry-pick -x a1b2c3d
```

执行后，提交信息会包含类似以下行：
```
(cherry picked from commit a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0)
```

### 高级用法

#### 应用合并提交

合并提交有多个父提交，需要使用 `-m` 选项指定要应用的父提交：

```bash
# 查看合并提交的父提交
git show --pretty=format:"%P" <merge-commit>

# 应用合并提交，使用第一个父提交
git cherry-pick -m 1 <merge-commit>

# 应用合并提交，使用第二个父提交
git cherry-pick -m 2 <merge-commit>
```

#### 解决 cherry-pick 冲突

当 cherry-pick 遇到冲突时：

::: code-group

```bash [Mac/Linux]
# 1. 查看冲突文件
git status

# 2. 手动编辑冲突文件，解决冲突

# 3. 标记冲突已解决
git add .

# 4. 继续 cherry-pick 操作
git cherry-pick --continue

# 或者中止 cherry-pick 操作
git cherry-pick --abort

# 或者退出 cherry-pick 操作（保留已解决的冲突）
git cherry-pick --quit
```

```powershell [Windows]
# 1. 查看冲突文件
git status

# 2. 手动编辑冲突文件，解决冲突

# 3. 标记冲突已解决
git add .

# 4. 继续 cherry-pick 操作
git cherry-pick --continue

# 或者中止 cherry-pick 操作
git cherry-pick --abort

# 或者退出 cherry-pick 操作（保留已解决的冲突）
git cherry-pick --quit
```

:::

#### 批量 cherry-pick 并合并

```bash
# 应用多个提交但不创建单独的提交
git cherry-pick -n a1b2c3d e4f5g6h

# 查看更改
git status

# 创建一个综合提交
git commit -m "批量应用修复：\n- 修复登录问题\n- 优化性能\n- 修复安全漏洞"
```

#### 从其他分支 cherry-pick

```bash
# 从其他分支 cherry-pick 提交
git cherry-pick feature-branch~3 feature-branch~1

# 从远程分支 cherry-pick 提交
git cherry-pick origin/develop~2
```

## cherry-pick 的应用场景

1. **选择性合并**：只合并分支中的特定提交，而不是整个分支
2. **修复回移植**：将 bug 修复从开发分支移植到稳定分支
3. **功能移植**：将特定功能从一个分支移植到另一个分支
4. **重构历史**：在不影响其他提交的情况下调整提交顺序
5. **恢复丢失的提交**：从其他分支恢复意外删除的提交

## 常见问题

### Q: cherry-pick 与 merge 有什么区别？

- `git cherry-pick`：只应用特定提交的更改，创建新的提交
- `git merge`：合并整个分支的所有更改，创建合并提交

### Q: cherry-pick 会保留原提交的作者信息吗？

是的，默认情况下，`git cherry-pick` 会保留原提交的作者信息。

### Q: 如何 cherry-pick 一个范围的提交？

```bash
# 应用从提交 A 到提交 B 的所有提交（包括 A 和 B）
git cherry-pick A^..B

# 应用从提交 A 到提交 B 的所有提交（不包括 A，包括 B）
git cherry-pick A..B
```

### Q: cherry-pick 后如何推送到远程？

```bash
# 推送到远程分支
git push origin main

# 如果是强制更新（不推荐）
git push origin -f main
```

### Q: 如何避免 cherry-pick 带来的冲突？

- 在 cherry-pick 前确保当前分支是最新的
- 先在本地分支上测试 cherry-pick
- 对于复杂的提交，考虑使用 `git rebase` 或 `git merge`

## 相关命令

- [git merge](/commands/branch/merge) - 合并分支
- [git rebase](/commands/branch/rebase) - 重新应用提交
- [git commit](/commands/basic/commit) - 创建提交
- [git reset](/commands/undo/reset) - 撤销提交