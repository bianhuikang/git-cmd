---
layout: home

hero:
  name: "Git 命令大全"
  text: "全面、详细的 Git 命令参考手册"
  tagline: 支持 Mac / Windows / Linux 三端兼容，含详细解释与示例
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 命令速查
      link: /commands/basic/init

features:
  - icon: 📚
    title: 命令分类清晰
    details: 将 Git 命令按功能分为基础、分支、远程、撤销、高级、配置六大类，方便查阅
  - icon: 💻
    title: 三端兼容
    details: 每个命令都标注 Mac、Windows、Linux 的兼容性和差异，确保跨平台使用
  - icon: 🔍
    title: 全站搜索
    details: 支持全文搜索，快速定位到具体命令和选项，提高查询效率
  - icon: ✏️
    title: 参与贡献
    details: 每个页面都支持直接跳转到 GitHub 提交编辑，欢迎一起完善文档
---

## 命令速查表

### 基础命令

| 命令 | 说明 |
| --- | --- |
| [git init](/commands/basic/init) | 初始化仓库 |
| [git clone](/commands/basic/clone) | 克隆远程仓库 |
| [git add](/commands/basic/add) | 添加文件到暂存区 |
| [git commit](/commands/basic/commit) | 提交更改 |
| [git status](/commands/basic/status) | 查看状态 |
| [git log](/commands/basic/log) | 查看提交历史 |

### 分支命令

| 命令 | 说明 |
| --- | --- |
| [git branch](/commands/branch/branch) | 分支管理 |
| [git checkout](/commands/branch/checkout) | 切换分支/恢复文件 |
| [git switch](/commands/branch/switch) | 切换分支 (推荐) |
| [git merge](/commands/branch/merge) | 合并分支 |
| [git rebase](/commands/branch/rebase) | 变基操作 |

### 远程命令

| 命令 | 说明 |
| --- | --- |
| [git remote](/commands/remote/remote) | 远程仓库管理 |
| [git fetch](/commands/remote/fetch) | 获取远程更新 |
| [git pull](/commands/remote/pull) | 拉取并合并 |
| [git push](/commands/remote/push) | 推送到远程 |

### 撤销命令

| 命令 | 说明 |
| --- | --- |
| [git reset](/commands/undo/reset) | 重置提交 |
| [git revert](/commands/undo/revert) | 撤销提交 |
| [git restore](/commands/undo/restore) | 恢复文件 |
| [git clean](/commands/undo/clean) | 清理未跟踪文件 |

### 高级命令

| 命令 | 说明 |
| --- | --- |
| [git stash](/commands/advanced/stash) | 暂存工作区 |
| [git tag](/commands/advanced/tag) | 标签管理 |
| [git cherry-pick](/commands/advanced/cherry-pick) | 挑选提交 |
| [git bisect](/commands/advanced/bisect) | 二分查找 |
| [git reflog](/commands/advanced/reflog) | 引用日志 |
