import {
  defineConfig,
  resolveSiteDataByRoute,
  type HeadConfig
} from 'vitepress'

import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons'

import llmstxt from 'vitepress-plugin-llms'

import { contentSlide } from './theme/utils/markdown/content-slide.ts';


// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "实时关键数据显示 MOD 手册",
  description: "黑神话悟空 实时关键数据显示 MOD 手册",

  metaChunk: true,

  markdown: {
    config(md) {
      md.use(groupIconMdPlugin, {
        titleBar: {
          includeSnippet: true,
        },
      })
      md.use(contentSlide)
    },
  },

  head: [
    [
      'link',
      { rel: 'icon', type: 'image/svg+xml', href: '/assets/logo.svg' }
    ],
    [
      'link',
      { rel: 'icon', type: 'image/png', href: '/assets/logo.png' }
    ],
    ['meta', { name: 'theme-color', content: '#3c8772' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'B1 ShowInfo Docs' }],
    ['meta', { property: 'og:url', content: 'https://b1.davidingplus.cn/' }],
    ['script', { src: '/live2d.js' }]
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: { src: '/assets/logo.svg', width: 24, height: 24 },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/B1-9Ban-BossRush/b1-showinfo-docs' }
    ],

    search: {
      provider: 'local',
      options: {
        detailedView: true
      }
    },

    footer: {
      message: `<span class="footer-filings">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">蜀ICP备2024088070号</a>
        <span class="footer-filings__separator" aria-hidden="true"></span>
        <a class="footer-filings__police" href="https://beian.mps.gov.cn/#/query/webSearch?code=51019002011222" target="_blank" rel="noopener noreferrer">
          <img src="/assets/mps.png" alt="" width="16" height="16">
          川公网安备51019002011222号
        </a>
      </span>`,
      copyright: 'Copyright © 2025-present <a href="https://davidingplus.cn/">DavidingPlus</a>'
    }
  },

  vite: {
    plugins: [
      groupIconVitePlugin(),
      llmstxt()
    ]
  },

  transformPageData: (pageData, ctx) => {
    const site = resolveSiteDataByRoute(
      ctx.siteConfig.site,
      pageData.relativePath
    )
    const title = `${pageData.title || site.title} | ${pageData.description || site.description}`
      ; ((pageData.frontmatter.head ??= []) as HeadConfig[]).push(
        ['meta', { property: 'og:locale', content: site.lang }],
        ['meta', { property: 'og:title', content: title }]
      )
  }
})
