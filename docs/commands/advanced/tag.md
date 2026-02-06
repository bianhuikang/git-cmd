# git tag

创建、列出、删除或验证 Git 标签，用于标记重要的提交点（如版本发布）。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git tag` 命令用于管理 Git 标签，标签是对特定提交的引用，通常用于标记重要的里程碑，如版本发布（v1.0.0）。Git 支持两种类型的标签：

1. **轻量标签（Lightweight）**：只是对特定提交的引用，不包含额外信息
2. **附注标签（Annotated）**：包含标签信息、作者、日期和 GPG 签名等元数据

## 语法

```bash
git tag [-a | -s | -u <key-id>] [-f] [-m <msg> | -F <file>] <tagname> [<commit> | <object>]
git tag -d <tagname>...
git tag -l [--sort=<key>] [--format=<format>] [<pattern>...]
git tag -v <tagname>...
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `-a, --annotate` | 创建附注标签 |
| `-s, --sign` | GPG 签名标签 |
| `-u <key-id>, --local-user=<key-id>` | 指定 GPG 密钥 ID |
| `-f, --force` | 强制创建标签，覆盖已存在的标签 |
| `-m <msg>, --message=<msg>` | 标签消息 |
| `-F <file>, --file=<file>` | 从文件读取标签消息 |
| `-d, --delete` | 删除指定标签 |
| `-l, --list` | 列出标签 |
| `--sort=<key>` | 排序标签 |
| `--format=<format>` | 自定义标签列表格式 |
| `-v, --verify` | 验证 GPG 签名的标签 |
| `<tagname>` | 标签名称 |
| `<commit>` | 要标记的提交（默认是当前 HEAD） |

## 示例

### 基本用法

#### 创建轻量标签

::: code-group

```bash [Mac/Linux]
# 在当前 HEAD 创建轻量标签
git tag v1.0.0

# 在指定提交创建轻量标签
git tag v1.0.0 a1b2c3d
```

```powershell [Windows]
# 在当前 HEAD 创建轻量标签
git tag v1.0.0

# 在指定提交创建轻量标签
git tag v1.0.0 a1b2c3d
```

:::

#### 创建附注标签

```bash
# 创建附注标签并添加消息
git tag -a v1.0.0 -m "版本 1.0.0 发布"

# 在指定提交创建附注标签
git tag -a v1.0.0 -m "版本 1.0.0 发布" a1b2c3d
```

#### 创建 GPG 签名标签

```bash
# 创建 GPG 签名标签
git tag -s v1.0.0 -m "GPG 签名的版本 1.0.0 发布"

# 使用指定的 GPG 密钥创建签名标签
git tag -u <gpg-key-id> -s v1.0.0 -m "使用指定密钥签名的标签"
```

#### 列出标签

```bash
# 列出所有标签
git tag

# 按模式列出标签
git tag -l "v1.*"

# 按模式列出标签并排序
git tag -l "v*" --sort=-v:refname

# 自定义格式列出标签
git tag -l --format="%(refname:short) %(objectname:short) %(subject)"
```

#### 查看标签信息

```bash
# 查看附注标签的详细信息
git show v1.0.0

# 查看轻量标签指向的提交
git show v1.0.0^{commit}
```

#### 删除标签

::: code-group

```bash [Mac/Linux]
# 删除本地标签
git tag -d v1.0.0

# 删除多个标签
git tag -d v1.0.0 v1.0.1
```

```powershell [Windows]
# 删除本地标签
git tag -d v1.0.0

# 删除多个标签
git tag -d v1.0.0 v1.0.1
```

:::

### 高级用法

#### 推送标签到远程仓库

```bash
# 推送单个标签到远程
git push origin v1.0.0

# 推送所有标签到远程
git push origin --tags

# 推送符合模式的标签
git push origin --tags "v1.*"
```

#### 从远程拉取标签

```bash
# 从远程拉取所有标签
git fetch origin --tags

# 拉取更新并获取标签
git pull --tags
```

#### 删除远程标签

```bash
# 删除远程标签
git push origin --delete v1.0.0

# 或使用旧语法
git push origin :refs/tags/v1.0.0
```

#### 验证签名标签

```bash
# 验证 GPG 签名的标签
git tag -v v1.0.0
```

#### 创建带注释的标签并包含变更日志

```bash
# 生成变更日志
git log --oneline --decorate --color=never v0.9.0..HEAD > changelog.txt

# 从文件创建标签
git tag -a v1.0.0 -F changelog.txt
```

## 标签类型对比

| 特性 | 轻量标签 | 附注标签 |
| --- | --- | --- |
| 存储方式 | 只是提交的引用 | 完整的对象，包含元数据 |
| 大小 | 很小 | 较大 |
| 信息 | 无额外信息 | 包含作者、日期、消息 |
| 签名 | 不支持 | 支持 GPG 签名 |
| 适用场景 | 临时标签、本地使用 | 版本发布、公开标签 |

## 常见问题

### Q: 如何在历史提交上创建标签？

```bash
# 在指定提交上创建标签
git tag -a v1.0.0 <commit-hash>

# 查看提交历史以找到要标记的提交
git log --oneline
```

### Q: 如何查看标签之间的差异？

```bash
# 查看两个标签之间的差异
git diff v1.0.0 v2.0.0

# 查看标签和分支之间的差异
git diff v1.0.0 main
```

### Q: 如何切换到标签？

标签是静态的，不能直接在标签上进行修改。如果需要基于标签进行开发，应该创建一个分支：

```bash
# 基于标签创建分支
git checkout -b release-v1.0.0 v1.0.0
```

### Q: 如何将标签移动到新的提交？

```bash
# 强制将标签移动到新的提交
git tag -f v1.0.0 HEAD

# 推送到远程（需要强制推送）
git push origin -f v1.0.0
```

### Q: 标签和分支有什么区别？

- **标签**：静态的，指向特定提交，不随新提交移动
- **分支**：动态的，随新提交自动移动，指向最新提交

## 相关命令

- [git branch](/commands/branch/branch) - 管理分支
- [git push](/commands/remote/push) - 推送标签到远程
- [git fetch](/commands/remote/fetch) - 从远程获取标签
- [git log](/commands/basic/log) - 查看提交历史