# git bisect

通过二分查找定位引入 bug 的提交，是调试和故障排查的强大工具。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git bisect` 命令使用二分查找算法在提交历史中快速定位引入特定 bug 的提交。它通过标记已知的好提交和坏提交，然后自动在两者之间进行二分查找，大大减少了需要测试的提交数量。

## 语法

```bash
git bisect start [--term-good=<term> --term-bad=<term>]
git bisect bad [<rev>]
git bisect good [<rev>...]
git bisect new [<rev>...]
git bisect old [<rev>...]
git bisect skip [<rev>...]
git bisect reset [<rev>]
git bisect visualize
git bisect replay <logfile>
git bisect log
git bisect run <command> [<arg>...]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `start` | 开始 bisect 会话 |
| `bad` | 标记当前提交或指定提交为坏提交 |
| `good` | 标记一个或多个提交为好提交 |
| `new` | `bad` 的同义词 |
| `old` | `good` 的同义词 |
| `skip` | 跳过指定提交（无法测试的提交） |
| `reset` | 结束 bisect 会话并返回到原始分支 |
| `visualize` | 可视化 bisect 过程（使用图形界面） |
| `replay` | 重放之前保存的 bisect 日志 |
| `log` | 显示当前 bisect 会话的日志 |
| `run` | 自动执行测试命令进行 bisect |
| `--term-good=<term>` | 自定义好提交的术语 |
| `--term-bad=<term>` | 自定义坏提交的术语 |

## 示例

### 基本用法

#### 手动 bisect 过程

::: code-group

```bash [Mac/Linux]
# 1. 开始 bisect 会话
git bisect start

# 2. 标记当前提交为坏提交
git bisect bad

# 3. 标记一个已知的好提交（例如发布版本）
git bisect good v1.0.0

# 4. Git 会自动检出中间提交，测试是否有 bug

# 5. 根据测试结果标记为好或坏
git bisect good  # 如果当前检出的提交没有 bug
git bisect bad   # 如果当前检出的提交有 bug

# 6. 重复步骤 4-5，直到找到引入 bug 的提交

# 7. 结束 bisect 会话并返回原始分支
git bisect reset
```

```powershell [Windows]
# 1. 开始 bisect 会话
git bisect start

# 2. 标记当前提交为坏提交
git bisect bad

# 3. 标记一个已知的好提交（例如发布版本）
git bisect good v1.0.0

# 4. Git 会自动检出中间提交，测试是否有 bug

# 5. 根据测试结果标记为好或坏
git bisect good  # 如果当前检出的提交没有 bug
git bisect bad   # 如果当前检出的提交有 bug

# 6. 重复步骤 4-5，直到找到引入 bug 的提交

# 7. 结束 bisect 会话并返回原始分支
git bisect reset
```

:::

#### 快速开始 bisect

```bash
# 一步到位开始 bisect
git bisect start HEAD v1.0.0

# 等同于
git bisect start
git bisect bad HEAD
git bisect good v1.0.0
```

### 高级用法

#### 自动 bisect

如果有自动化测试脚本，可以使用 `git bisect run` 自动完成整个 bisect 过程：

```bash
# 创建测试脚本
cat > test-bug.sh << 'EOF'
#!/bin/bash
# 测试是否存在 bug
if ./run-tests.sh | grep -q "Error:"; then
  exit 1  # 有 bug，返回非零退出码
else
  exit 0  # 无 bug，返回零退出码
fi
EOF

# 赋予执行权限
chmod +x test-bug.sh

# 开始自动 bisect
git bisect start HEAD v1.0.0
git bisect run ./test-bug.sh

# 结束 bisect 会话
git bisect reset
```

#### 跳过无法测试的提交

```bash
# 跳过指定提交（例如无法编译的提交）
git bisect skip a1b2c3d

# 跳过多个提交
git bisect skip a1b2c3d e4f5g6h

# 跳过范围的提交
git bisect skip a1b2c3d..e4f5g6h
```

#### 查看 bisect 日志

```bash
# 查看当前 bisect 会话的日志
git bisect log

# 保存 bisect 日志到文件
git bisect log > bisect.log

# 重放之前的 bisect 日志
git bisect replay bisect.log
```

#### 自定义术语

```bash
# 使用自定义术语开始 bisect
git bisect start --term-good=pass --term-bad=fail

# 标记提交
git bisect pass v1.0.0
git bisect fail HEAD
```

## bisect 的工作原理

1. **初始化**：标记一个坏提交（有 bug）和一个好提交（无 bug）
2. **二分查找**：Git 计算两者之间的中间提交并检出
3. **测试**：你测试当前检出的提交是否有 bug
4. **标记**：根据测试结果标记为好或坏
5. **重复**：Git 继续计算新的中间提交，重复测试过程
6. **定位**：当缩小到单个提交时，Git 会报告这是引入 bug 的提交

## 常见问题

### Q: 如何确定好提交和坏提交？

- **坏提交**：当前有 bug 的提交，或者已知引入 bug 的提交
- **好提交**：已知没有 bug 的提交，通常是上一个稳定版本或发布版本

### Q: bisect 过程中如何中断并稍后继续？

```bash
# 中断 bisect 并切换到其他分支
git bisect reset

# 稍后重新开始，使用之前的好提交和坏提交
git bisect start HEAD v1.0.0
```

### Q: 如何处理无法测试的提交？

使用 `git bisect skip` 命令跳过这些提交：

```bash
# 跳过无法编译的提交
git bisect skip
```

### Q: bisect 后如何修复找到的 bug？

1. 查看引入 bug 的提交详情：`git show <commit>`
2. 分析代码更改，找出 bug 原因
3. 创建修复提交：`git commit -m "Fix bug introduced in <commit>"`
4. 推送到远程：`git push origin main`

### Q: 如何使用 bisect 查找特定功能的引入？

可以使用 bisect 查找功能的引入，只需要反转好/坏的定义：

```bash
# 开始 bisect
git bisect start

# 标记当前提交为好（有功能）
git bisect good

# 标记旧提交为坏（无功能）
git bisect bad v0.9.0

# 测试每个检出的提交是否有功能
```

## 相关命令

- [git log](/commands/basic/log) - 查看提交历史
- [git show](/commands/basic/show) - 查看提交详情
- [git checkout](/commands/branch/checkout) - 检出特定提交
- [git reset](/commands/undo/reset) - 重置分支状态