# 安装 Git

本页面详细介绍如何在不同操作系统上安装 Git。

## Mac

### 方法一：Homebrew（推荐）

```bash
# 安装 Homebrew（如果未安装）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 安装 Git
brew install git
```

### 方法二：Xcode Command Line Tools

```bash
xcode-select --install
```

这会安装 Apple 提供的 Git 版本，但可能不是最新版。

### 方法三：官方安装包

从 [Git 官网](https://git-scm.com/download/mac) 下载 `.dmg` 安装包。

## Windows

### 方法一：winget（推荐）

Windows 10/11 用户可使用内置的包管理器：

```powershell
winget install Git.Git
```

### 方法二：Chocolatey

```powershell
choco install git
```

### 方法三：Scoop

```powershell
scoop install git
```

### 方法四：官方安装包

从 [Git 官网](https://git-scm.com/download/win) 下载安装程序。

安装时建议选项：
- **Adjusting your PATH environment**: 选择 "Git from the command line and also from 3rd-party software"
- **Choosing the SSH executable**: 选择 "Use bundled OpenSSH"
- **Choosing HTTPS transport backend**: 选择 "Use the OpenSSL library"
- **Configuring the line ending conversions**: 选择 "Checkout Windows-style, commit Unix-style line endings"
- **Configuring the terminal emulator**: 选择 "Use Windows' default console window" 或 "Use MinTTY"

## Linux

### Debian / Ubuntu

```bash
sudo apt update
sudo apt install git
```

### Fedora

```bash
sudo dnf install git
```

### CentOS / RHEL

```bash
# CentOS 7
sudo yum install git

# CentOS 8 / RHEL 8+
sudo dnf install git
```

### Arch Linux

```bash
sudo pacman -S git
```

### openSUSE

```bash
sudo zypper install git
```

### 从源码编译安装

如需最新版本：

```bash
# 安装依赖
sudo apt install make libssl-dev libghc-zlib-dev libcurl4-gnutls-dev libexpat1-dev gettext

# 下载源码
wget https://github.com/git/git/archive/refs/tags/v2.43.0.tar.gz
tar -xzf v2.43.0.tar.gz
cd git-2.43.0

# 编译安装
make prefix=/usr/local all
sudo make prefix=/usr/local install
```

## 验证安装

安装完成后，打开终端验证：

```bash
git --version
```

输出示例：

```
git version 2.43.0
```

## 安装后配置

请参考 [快速开始](/guide/getting-started#初始配置) 进行基本配置。
