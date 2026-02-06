# git clone

克隆（复制）一个远程仓库到本地。

## 平台兼容性

| Mac | Windows | Linux |
| --- | ------- | ----- |
| ✅  | ✅      | ✅    |

## 概述

`git clone` 命令用于创建一个远程仓库的本地副本。它会自动：
- 创建目标目录
- 初始化 `.git` 目录
- 拉取所有数据
- 检出默认分支的最新版本

## 语法

```bash
git clone [options] <repository> [<directory>]
```

## 常用选项

| 选项 | 说明 |
| --- | --- |
| `<repository>` | 要克隆的仓库 URL |
| `<directory>` | 本地目录名（可选） |
| `-b <branch>`, `--branch <branch>` | 克隆指定分支 |
| `--depth <depth>` | 浅克隆，只获取最近的 N 次提交 |
| `--single-branch` | 只克隆单个分支 |
| `--recurse-submodules` | 递归克隆子模块 |
| `--shallow-submodules` | 浅克隆子模块 |
| `-o <name>`, `--origin <name>` | 指定远程仓库名称（默认 origin） |
| `--bare` | 克隆为裸仓库 |
| `--mirror` | 镜像克隆（包含所有引用） |
| `-q, --quiet` | 静默模式 |
| `--progress` | 显示进度 |

## 示例

### 基本用法

克隆仓库到当前目录：

```bash
git clone https://github.com/username/repository.git
```

指定本地目录名：

```bash
git clone https://github.com/username/repository.git my-project
```

### 支持的协议

::: code-group

```bash [HTTPS]
git clone https://github.com/username/repo.git
```

```bash [SSH]
git clone git@github.com:username/repo.git
```

```bash [Git 协议]
git clone git://github.com/username/repo.git
```

```bash [本地路径]
git clone /path/to/local/repo
git clone file:///path/to/local/repo
```

:::

### 克隆指定分支

只克隆特定分支：

```bash
git clone -b develop https://github.com/username/repo.git
```

### 浅克隆

只获取最近的提交历史，适合大型仓库：

```bash
# 只获取最近 1 次提交
git clone --depth 1 https://github.com/username/repo.git

# 只获取最近 10 次提交
git clone --depth 10 https://github.com/username/repo.git
```

::: tip 适用场景
浅克隆适合：
- CI/CD 构建
- 只需要最新代码，不需要历史
- 网络较慢或存储有限
:::

### 单分支克隆

只克隆单个分支（配合浅克隆更高效）：

```bash
git clone --single-branch --branch main https://github.com/username/repo.git
```

### 递归克隆子模块

仓库包含子模块时：

```bash
git clone --recurse-submodules https://github.com/username/repo.git
```

如果忘记了 `--recurse-submodules`，可以后续执行：

```bash
git submodule update --init --recursive
```

### 镜像克隆

完整复制仓库（包括所有分支、标签和引用）：

```bash
git clone --mirror https://github.com/username/repo.git
```

常用于：
- 创建仓库备份
- 迁移仓库到其他服务器

### 克隆到特定目录

::: code-group

```bash [Mac/Linux]
git clone https://github.com/username/repo.git ~/projects/my-repo
```

```powershell [Windows]
git clone https://github.com/username/repo.git C:\projects\my-repo
```

:::

### 配置克隆参数

克隆时设置配置项：

```bash
git clone -c core.autocrlf=input https://github.com/username/repo.git
```

## SSH 配置

### 生成 SSH 密钥

::: code-group

```bash [Mac/Linux]
ssh-keygen -t ed25519 -C "your.email@example.com"
```

```powershell [Windows]
ssh-keygen -t ed25519 -C "your.email@example.com"
```

:::

### 添加 SSH 密钥到 ssh-agent

::: code-group

```bash [Mac]
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

```bash [Linux]
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

```powershell [Windows]
# 启动 ssh-agent 服务
Start-Service ssh-agent

# 添加密钥
ssh-add $env:USERPROFILE\.ssh\id_ed25519
```

:::

### 测试 SSH 连接

```bash
ssh -T git@github.com
```

## 克隆性能优化

### 部分克隆（Git 2.22+）

只下载需要的对象：

```bash
# 不下载 blob（文件内容），需要时再获取
git clone --filter=blob:none https://github.com/username/repo.git

# 限制 blob 大小
git clone --filter=blob:limit=1m https://github.com/username/repo.git
```

### 稀疏检出

只检出部分目录：

```bash
git clone --sparse https://github.com/username/repo.git
cd repo
git sparse-checkout set src/ docs/
```

## 常见问题

### Q: 克隆速度太慢怎么办？

1. **使用浅克隆**：
   ```bash
   git clone --depth 1 <repo>
   ```

2. **使用镜像站点**（中国用户）：
   ```bash
   # 使用 gitclone.com 代理
   git clone https://gitclone.com/github.com/username/repo.git
   ```

3. **配置代理**：
   ```bash
   git config --global http.proxy http://127.0.0.1:7890
   ```

### Q: 权限被拒绝 (Permission denied)？

- 检查 SSH 密钥是否正确配置
- 确认公钥已添加到 GitHub/GitLab
- 检查仓库访问权限

### Q: 如何转换克隆协议？

从 HTTPS 转为 SSH：

```bash
git remote set-url origin git@github.com:username/repo.git
```

### Q: 克隆后如何查看远程信息？

```bash
git remote -v
```

## 相关命令

- [git init](/commands/basic/init) - 初始化仓库
- [git fetch](/commands/remote/fetch) - 获取远程更新
- [git pull](/commands/remote/pull) - 拉取远程更新
- [git remote](/commands/remote/remote) - 管理远程仓库
