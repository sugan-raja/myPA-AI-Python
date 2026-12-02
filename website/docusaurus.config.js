// @ts-check

import {themes as prismThemes} from 'prism-react-renderer';
import navbar from './navbar.js';

const editBaseUrl = 'https://github.com/sugan-raja/myPA-AI-Python/edit/master/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Taskmate AI',
  tagline: 'A Python voice assistant for your desktop',
  favicon: 'img/taskmate.svg',
  url: 'https://sugan-raja.github.io',
  baseUrl: '/myPA-AI-Python/',
  trailingSlash: true,
  organizationName: 'sugan-raja',
  projectName: 'myPA-AI-Python',
  onBrokenLinks: 'throw',
  future: {v4: true},
  i18n: {defaultLocale: 'en', locales: ['en']},
  markdown: {hooks: {onBrokenMarkdownLinks: 'throw'}},

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */ ({
        hashed: 'filename',
        indexBlog: false,
        indexPages: false,
      }),
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */ ({
        docs: {
          sidebarPath: './sidebar.js',
          editUrl: ({docPath}) => `${editBaseUrl}website/docs/${docPath}`,
          sidebarItemsGenerator: ({defaultSidebarItemsGenerator, ...args}) =>
            defaultSidebarItemsGenerator({
              ...args,
              docs: args.docs.filter(({frontMatter}) => frontMatter.displayed_sidebar !== null),
            }),
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      }),
    ],
  ],

  themeConfig: /** @type {import('@docusaurus/preset-classic').ThemeConfig} */ ({
    navbar,
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Installation', to: '/docs/getting-started/installation'},
            {label: 'Commands', to: '/docs/using-mypa/commands'},
            {label: 'Demo', to: '/docs/demo'},
          ],
        },
        {
          title: 'Legal',
          items: [
            {label: 'Privacy', to: '/docs/privacy'},
            {label: 'Credits', to: '/docs/credits'},
          ],
        },
      ],
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.nightOwl,
      additionalLanguages: ['powershell'],
    },
  }),
};

export default config;
