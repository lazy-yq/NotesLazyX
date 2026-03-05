import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
import { createLinks } from "./utils/getFiles";
export default defineConfig({
  title: "懒羊羊我小弟的知识库",
  description: "A VitePress Site",
  head: [
    [
      "link",
      {
        rel: "icon",
        type: "image/png",
        href: "/avatar.png", // 对应public/avatar.png文件
      },
    ],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config

    outline: {
      level: [2, 4], // 显示h2到h4标题
      label: "目录大纲", // 自定义标题文字
    },
    logo: "/avatar.png",
    nav: [
      { text: "前端", link: "/web" },
      { text: "前端工程化", link: "/frontEndEngineering" },
      { text: "面试题", link: "/interview" },
      { text: "CSDN博客", link: "https://blog.csdn.net/IO14122?type=blog" },
    ],
    // 侧边栏配置
    sidebar: {
      // 基础语言
      "/web/": [
        {
          text: "基础语言",
          items: [
            {
              text: "HTML",
              link: "/web/langue/html",
              collapsed: false,
              items: createLinks("../../web/langue/html"),
            },
            {
              text: "CSS",
              link: "/web/langue/css",
              collapsed: false,
              items: createLinks("../../web/langue/css"),
            },
            {
              text: "JavaScript",
              collapsed: false,
              link: "/web/langue/javaScript",
            },
          ],
        },
      ],
      // 前端工程化
      "/frontEndEngineering/": [
        {
          text: "模块化",
          // collapsed: true,
          items: [
            { text: "Configuration", link: "/guide/configuration" },
            { text: "Troubleshooting", link: "/guide/troubleshooting" },
          ],
        },
      ],
      // 面试题
      "/interview/": [
        {
          text: "面试题",
          // collapsed: true,
          items: [
            {
              // Scenario question
              text: "场景题",
              collapsed: false,
              link: "/interview/scenarioQuestion/",
              items: [
                {
                  text: "前端水印实现方式",
                  link: "/interview/scenarioQuestion/前端水印实现方式",
                },
              ],
            },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
