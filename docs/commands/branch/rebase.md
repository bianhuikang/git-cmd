# git rebase

变基 - 将提交重新应用到另一个基点上。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git rebase` 将当前分支的提交"移动"到另一个分支的顶端，创建线性的提交历史。与 `merge` 不同，rebase 会重写提交历史。

## 语法

```bash
git rebase [<upstream>] [<branch>]
git rebase -i [<upstream>]
git rebase --onto <newbase> <upstream> [<branch>]
git rebase --abort
git rebase --continue
git rebase --skip
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-i`, `--interactive` | 交互式变基 |
| `--onto <newbase>` | 指定新的基点 |
| `--continue` | 解决冲突后继续 |
| `--abort` | 中止变基，恢复原状态 |
| `--skip` | 跳过当前提交 |
| `-p`, `--preserve-merges` | 保留合并提交（已废弃） |
| `--rebase-merges` | 重新创建合并提交 |
| `--autosquash` | 自动处理 fixup/squash 提交 |
| `--autostash` | 自动暂存和恢复工作区 |
| `-x <cmd>` | 每个提交后执行命令 |

## 示例

### 基本变基

将当前分支变基到 main：

```bash
git switch feature
git rebase main
```

变基过程：

```
变基前:
main:    A---B---C
              \
feature:       D---E

变基后:
main:    A---B---C
                  \
feature:           D'---E'
```

### 变基远程分支

同步远程 main 分支的更改：

```bash
git fetch origin
git rebase origin/main
```

### 交互式变基

修改、重排、合并提交：

```bash
# 变基最近 3 个提交
git rebase -i HEAD~3

# 变基到特定提交
git rebase -i abc1234
```

编辑器中的指令：

```
pick abc1234 第一个提交
pick def5678 第二个提交
pick ghi9012 第三个提交
```

可用命令：

| 命令 | 简写 | 说明 |
| --- | --- | --- |
| `pick` | `p` | 使用该提交 |
| `reword` | `r` | 使用提交，但编辑提交信息 |
| `edit` | `e` | 使用提交，但停下来修改 |
| `squash` | `s` | 与上一个提交合并 |
| `fixup` | `f` | 与上一个提交合并，丢弃提交信息 |
| `drop` | `d` | 删除提交 |
| `exec` | `x` | 执行 shell 命令 |

### 合并多个提交

```bash
git rebase -i HEAD~3
```

将 `squash` 或 `fixup` 应用到要合并的提交：

```
pick abc1234 feat: 添加功能
squash def5678 fix: 修复小问题
squash ghi9012 style: 代码格式化
```

结果：三个提交合并为一个。

### 修改提交信息

```bash
git rebase -i HEAD~2
```

将要修改的提交标记为 `reword`：

```
reword abc1234 旧的提交信息
pick def5678 另一个提交
```

### 重新排序提交

```bash
git rebase -i HEAD~3
```

调换行的顺序：

```
pick ghi9012 第三个提交
pick abc1234 第一个提交
pick def5678 第二个提交
```

### 删除提交

使用 `drop` 或直接删除该行：

```
pick abc1234 保留的提交
drop def5678 要删除的提交
pick ghi9012 保留的提交
```

### 拆分提交

```bash
git rebase -i HEAD~3
```

标记要拆分的提交为 `edit`：

```
edit abc1234 要拆分的提交
pick def5678 其他提交
```

变基暂停后：

```bash
# 撤销最后一次提交，但保留更改
git reset HEAD^

# 分多次提交
git add file1.txt
git commit -m "第一部分"

git add file2.txt
git commit -m "第二部分"

# 继续变基
git rebase --continue
```

### onto 变基

将一系列提交移动到新的基点：

```bash
git rebase --onto main feature bugfix
```

场景示例：

```
变基前:
main:    A---B---C
              \
feature:       D---E
                    \
bugfix:              F---G

命令: git rebase --onto main feature bugfix

变基后:
main:    A---B---C
              |   \
feature:      |    D---E
              \
bugfix:        F'---G'
```

### 处理冲突

变基过程中遇到冲突：

```bash
# 解决冲突后
git add <resolved-files>
git rebase --continue

# 跳过当前提交
git rebase --skip

# 中止变基
git rebase --abort
```

### 自动暂存

变基前自动暂存工作区更改：

```bash
git rebase --autostash main
```

### 配合 fixup 提交

创建 fixup 提交：

```bash
git commit --fixup=abc1234
```

变基时自动处理：

```bash
git rebase -i --autosquash main
```

## rebase vs merge

| 特性 | rebase | merge |
| --- | --- | --- |
| 历史 | 线性、整洁 | 保留完整合并历史 |
| 提交 | 重写提交（新的 hash） | 创建合并提交 |
| 冲突 | 逐个提交处理 | 一次性处理 |
| 安全性 | 会改变历史 | 不改变历史 |
| 适用场景 | 个人分支、整理提交 | 公共分支、团队协作 |

::: danger 黄金法则
**永远不要在公共分支上使用 rebase！**

已经推送到远程并被其他人使用的分支不应该 rebase，这会给协作者带来问题。
:::

## 常见工作流

### 保持功能分支同步

```bash
# 在功能分支上
git fetch origin
git rebase origin/main

# 或使用 pull --rebase
git pull --rebase origin main
```

### 整理提交后推送

```bash
# 整理本地提交
git rebase -i HEAD~5

# 强制推送（只对个人分支）
git push --force-with-lease origin feature
```

### 配置默认 pull 行为

```bash
# 设置 pull 时默认使用 rebase
git config --global pull.rebase true
```

## 常见问题

### Q: 变基后如何推送？

```bash
# 使用 --force-with-lease（推荐）
git push --force-with-lease origin feature

# 或使用 --force（不推荐）
git push --force origin feature
```

### Q: 如何撤销变基？

使用 reflog 找回原来的位置：

```bash
git reflog
# 找到变基前的 HEAD 位置
git reset --hard HEAD@{n}
```

### Q: 变基时每个提交都有冲突？

可能是因为多次合并导致的。可以考虑：
- 使用 `merge` 代替
- 一次性 squash 所有提交后再变基

### Q: 如何变基时保留合并提交？

```bash
git rebase --rebase-merges main
```

## 相关命令

- [git merge](/commands/branch/merge) - 合并分支
- [git cherry-pick](/commands/advanced/cherry-pick) - 挑选提交
- [git reset](/commands/undo/reset) - 重置提交
- [git reflog](/commands/advanced/reflog) - 引用日志
