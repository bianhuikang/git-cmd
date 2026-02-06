# git config

配置 Git 的各种设置，包括用户信息、编辑器、别名等。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git config` 命令用于配置 Git 的各种设置，可以设置为不同的作用域：

1. **局部作用域（local）**：只对当前仓库有效，配置存储在 `.git/config` 文件中
2. **全局作用域（global）**：对当前用户的所有仓库有效，配置存储在用户主目录的 `.gitconfig` 文件中
3. **系统作用域（system）**：对系统上所有用户的所有仓库有效，配置存储在系统级的配置文件中

## 语法

```bash
git config [<file-option>] [--type=<type>] [-z|--null] name [value [value_regex]]
git config [<file-option>] [--type=<type>] [-z|--null] --add name value
git config [<file-option>] [--type=<type>] [-z|--null] --replace-all name value [value_regex]
git config [<file-option>] [--type=<type>] [-z|--null] --get name [value_regex]
git config [<file-option>] [--type=<type>] [-z|--null] --get-all name [value_regex]
git config [<file-option>] [--type=<type>] [-z|--null] --get-regexp name_regex [value_regex]
git config [<file-option>] [-z|--null] --list [--name-only]
git config [<file-option>] [-z|--null] --remove-section name
git config [<file-option>] [-z|--null] --rename-section old_name new_name
git config [<file-option>] [-z|--null] --unset name [value_regex]
git config [<file-option>] [-z|--null] --unset-all name [value_regex]
git config [<file-option>] [-z|--null] --unset-section name
git config [<file-option>] -e|--edit
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `--local` | 局部作用域（默认） |
| `--global` | 全局作用域 |
| `--system` | 系统作用域 |
| `--add` | 添加新的配置项 |
| `--replace-all` | 替换所有匹配的配置项 |
| `--get` | 获取配置项的值 |
| `--get-all` | 获取所有匹配的配置项值 |
| `--get-regexp` | 按正则表达式获取配置项 |
| `--list` | 列出所有配置项 |
| `--name-only` | 只显示配置项名称 |
| `--remove-section` | 删除整个配置节 |
| `--rename-section` | 重命名配置节 |
| `--unset` | 删除配置项 |
| `--unset-all` | 删除所有匹配的配置项 |
| `--unset-section` | 删除配置节 |
| `-e, --edit` | 编辑配置文件 |
| `--type=<type>` | 指定配置项的类型 |
| `-z, --null` | 使用 null 字符作为分隔符 |
| `name` | 配置项的名称 |
| `value` | 配置项的值 |

## 示例

### 基本用法

#### 设置用户信息

::: code-group

```bash [Mac/Linux]
# 设置全局用户名
git config --global user.name "Your Name"

# 设置全局邮箱
git config --global user.email "your.email@example.com"

# 设置局部用户名（只对当前仓库有效）
git config user.name "Your Name"

# 设置局部邮箱（只对当前仓库有效）
git config user.email "your.email@example.com"
```

```powershell [Windows]
# 设置全局用户名
git config --global user.name "Your Name"

# 设置全局邮箱
git config --global user.email "your.email@example.com"

# 设置局部用户名（只对当前仓库有效）
git config user.name "Your Name"

# 设置局部邮箱（只对当前仓库有效）
git config user.email "your.email@example.com"
```

:::

#### 查看配置

```bash
# 查看所有配置（包括局部、全局和系统）
git config --list

# 查看全局配置
git config --global --list

# 查看局部配置
git config --local --list

# 查看特定配置项
git config user.name
git config user.email
```

#### 编辑配置文件

```bash
# 编辑全局配置文件
git config --global --edit

# 编辑局部配置文件
git config --local --edit

# 编辑系统配置文件
git config --system --edit
```

### 高级用法

#### 设置默认编辑器

```bash
# 设置全局默认编辑器为 VS Code
git config --global core.editor "code --wait"

# 设置全局默认编辑器为 Vim
git config --global core.editor "vim"

# 设置全局默认编辑器为 Notepad++ (Windows)
git config --global core.editor "'C:/Program Files/Notepad++/notepad++.exe' -multiInst -notabbar -nosession -noPlugin"
```

#### 设置换行符处理

```bash
# 设置自动转换换行符（推荐）
git config --global core.autocrlf true  # Windows
git config --global core.autocrlf input  # Mac/Linux

# 禁用自动转换换行符
git config --global core.autocrlf false
```

#### 设置颜色显示

```bash
# 启用所有 Git 命令的颜色显示
git config --global color.ui true

# 自定义颜色设置
git config --global color.status.added green
git config --global color.status.changed yellow
git config --global color.status.untracked red
git config --global color.diff.old red
git config --global color.diff.new green
git config --global color.branch.current green
git config --global color.branch.local yellow
git config --global color.branch.remote red
```

#### 设置别名

```bash
# 设置常用命令的别名
git config --global alias.st status
git config --global alias.ci commit
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"
git config --global alias.lg "log --oneline --graph --decorate --all"
git config --global alias.lga "log --oneline --graph --decorate --all"

# 使用别名
git st  # 等同于 git status
git ci -m "message"  # 等同于 git commit -m "message"
git co main  # 等同于 git checkout main
git br  # 等同于 git branch
git lg  # 查看美观的提交历史
```

#### 设置推送行为

```bash
# 设置默认推送行为（Git 2.0+ 默认是 simple）
git config --global push.default simple

# 其他推送行为选项
# matching: 推送所有匹配的分支
# upstream: 推送当前分支到其上游分支
# current: 推送当前分支
# nothing: 不推送任何分支
```

#### 设置远程仓库默认分支

```bash
# 设置默认分支名称为 main（Git 2.28+）
git config --global init.defaultBranch main

# 查看默认分支设置
git config init.defaultBranch
```

#### 设置缓存凭证

```bash
# 设置凭证缓存时间（秒）
git config --global credential.helper "cache --timeout=3600"

# 在 Windows 上使用凭据管理器
git config --global credential.helper manager

# 在 Mac 上使用 Keychain
git config --global credential.helper osxkeychain

# 在 Linux 上使用 Libsecret
git config --global credential.helper libsecret
```

#### 删除配置项

```bash
# 删除局部配置项
git config --unset user.name

# 删除全局配置项
git config --global --unset user.name

# 删除所有匹配的配置项
git config --global --unset-all user.name
```

## 配置文件位置

| 作用域 | 配置文件位置 | 优先级 |
| --- | --- | --- |
| 局部（local） | `.git/config` | 最高 |
| 全局（global） | `~/.gitconfig` 或 `%USERPROFILE%\.gitconfig` | 中等 |
| 系统（system） | `/etc/gitconfig` 或 `C:\Program Files\Git\mingw64\etc\gitconfig` | 最低 |

## 常见配置项

| 配置项 | 说明 | 默认值 |
| --- | --- | --- |
| `user.name` | 用户名 | 无 |
| `user.email` | 邮箱地址 | 无 |
| `core.editor` | 默认编辑器 | 系统默认编辑器 |
| `core.autocrlf` | 换行符处理 | `false` |
| `core.safecrlf` | 换行符安全检查 | `warn` |
| `core.ignorecase` | 大小写敏感 | `true` (Windows), `false` (Mac/Linux) |
| `color.ui` | 颜色显示 | `false` |
| `push.default` | 默认推送行为 | `simple` |
| `init.defaultBranch` | 默认分支名称 | `main` (Git 2.28+) |
| `credential.helper` | 凭证助手 | 无 |
| `alias.*` | 命令别名 | 无 |

## 常见问题

### Q: 如何查看当前 Git 的所有配置？

```bash
git config --list
```

### Q: 如何重置 Git 配置到默认值？

```bash
# 删除全局配置文件
rm ~/.gitconfig  # Mac/Linux
Remove-Item ~/.gitconfig  # Windows PowerShell

# 或者逐个删除配置项
git config --global --unset-all user.name
git config --global --unset-all user.email
# ... 其他配置项
```

### Q: 如何设置 Git 忽略文件权限的变化？

```bash
git config --global core.fileMode false
```

### Q: 如何设置 Git 忽略换行符的变化？

```bash
git config --global core.whitespace cr-at-eol
```

### Q: 如何检查 Git 配置的语法错误？

```bash
# 编辑配置文件时 Git 会自动检查语法
# 或者使用 --list 命令查看是否能正常读取配置
git config --list
```

## 相关命令

- [git alias](/commands/config/alias) - 管理 Git 别名
- [git init](/commands/basic/init) - 初始化 Git 仓库
- [git remote](/commands/remote/remote) - 管理远程仓库