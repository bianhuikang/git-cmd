import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Git 命令大全',
  description: 'Git 全命令合集 - 详细解释与示例',
  lang: 'zh-CN',
  
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  // 启用最后更新时间
  lastUpdated: true,

  themeConfig: {
    logo: '/logo.svg',
    
    // 导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      {
        text: '命令分类',
        items: [
          { text: '基础命令', link: '/commands/basic/init' },
          { text: '分支命令', link: '/commands/branch/branch' },
          { text: '远程命令', link: '/commands/remote/remote' },
          { text: '撤销命令', link: '/commands/undo/reset' },
          { text: '高级命令', link: '/commands/advanced/stash' },
          { text: '配置命令', link: '/commands/config/config' }
        ]
      }
    ],

    // 侧边栏
    sidebar: {
      '/guide/': [
        {
          text: '指南',
          items: [
            { text: '快速开始', link: '/guide/getting-started' },
            { text: '安装 Git', link: '/guide/installation' }
          ]
        }
      ],
      '/commands/': [
        {
          text: '基础命令',
          collapsed: false,
          items: [
            { text: 'git init (初始化)', link: '/commands/basic/init' },
            { text: 'git clone (克隆)', link: '/commands/basic/clone' },
            { text: 'git add (添加)', link: '/commands/basic/add' },
            { text: 'git commit (提交)', link: '/commands/basic/commit' },
            { text: 'git status (状态)', link: '/commands/basic/status' },
            { text: 'git log (日志)', link: '/commands/basic/log' },
            { text: 'git diff (差异)', link: '/commands/basic/diff' },
            { text: 'git show (显示)', link: '/commands/basic/show' }
          ]
        },
        {
          text: '分支命令',
          collapsed: false,
          items: [
            { text: 'git branch (分支)', link: '/commands/branch/branch' },
            { text: 'git checkout (检出)', link: '/commands/branch/checkout' },
            { text: 'git switch (切换)', link: '/commands/branch/switch' },
            { text: 'git merge (合并)', link: '/commands/branch/merge' },
            { text: 'git rebase (变基)', link: '/commands/branch/rebase' }
          ]
        },
        {
          text: '远程命令',
          collapsed: false,
          items: [
            { text: 'git remote (远程)', link: '/commands/remote/remote' },
            { text: 'git fetch (获取)', link: '/commands/remote/fetch' },
            { text: 'git pull (拉取)', link: '/commands/remote/pull' },
            { text: 'git push (推送)', link: '/commands/remote/push' }
          ]
        },
        {
          text: '撤销命令',
          collapsed: false,
          items: [
            { text: 'git reset (重置)', link: '/commands/undo/reset' },
            { text: 'git revert (撤销)', link: '/commands/undo/revert' },
            { text: 'git restore (恢复)', link: '/commands/undo/restore' },
            { text: 'git clean (清理)', link: '/commands/undo/clean' }
          ]
        },
        {
          text: '高级命令',
          collapsed: false,
          items: [
            { text: 'git stash (暂存)', link: '/commands/advanced/stash' },
            { text: 'git tag (标签)', link: '/commands/advanced/tag' },
            { text: 'git cherry-pick (挑选)', link: '/commands/advanced/cherry-pick' },
            { text: 'git bisect (二分查找)', link: '/commands/advanced/bisect' },
            { text: 'git reflog (引用日志)', link: '/commands/advanced/reflog' },
            { text: 'git submodule (子模块)', link: '/commands/advanced/submodule' },
            { text: 'git worktree (工作树)', link: '/commands/advanced/worktree' }
          ]
        },
        {
          text: '配置命令',
          collapsed: false,
          items: [
            { text: 'git config (配置)', link: '/commands/config/config' },
            { text: 'git alias (别名)', link: '/commands/config/alias' }
          ]
        }
      ]
    },

    // 本地搜索
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/your-username/git-cmd' }
    ],

    // 编辑链接 - 跳转到 GitHub 编辑
    editLink: {
      pattern: 'https://github.com/your-username/git-cmd/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    // 页脚
    footer: {
      message: '基于 MIT 许可发布',
      copyright: 'Copyright © 2024-present'
    },

    // 文档页脚
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    // 大纲
    outline: {
      label: '页面导航',
      level: [2, 3]
    },

    // 最后更新时间
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    // 返回顶部
    returnToTopLabel: '返回顶部',

    // 侧边栏菜单标签
    sidebarMenuLabel: '菜单',

    // 深色模式切换标签
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  }
})
