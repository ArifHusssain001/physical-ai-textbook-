import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Physical AI & Humanoid Robotics',
  tagline: 'Created by Arif Hussain - An AI-native interactive textbook for learning Physical AI and Humanoid Robotics',
  favicon: 'img/favicon.ico',

  // GitHub Pages configuration - REPLACE WITH YOUR USERNAME
  url: 'https://YOUR_GITHUB_USERNAME.github.io',
  baseUrl: '/physical-ai-textbook/',
  organizationName: 'YOUR_GITHUB_USERNAME',
  projectName: 'physical-ai-textbook',
  
  // Important for GitHub Pages
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook/tree/main/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook/tree/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Physical AI & Humanoid Robotics',
      logo: {
        alt: 'Physical AI Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Textbook',
        },
        {to: '/blog', label: 'Updates', position: 'left'},
        {
          href: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Course',
          items: [
            {
              label: 'Start Learning',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Creator',
          items: [
            {
              label: 'Arif Hussain',
              href: 'https://github.com/YOUR_GITHUB_USERNAME',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/YOUR_GITHUB_USERNAME/physical-ai-textbook',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Arif Hussain. Physical AI Textbook Platform - Built for Panaversity Hackathon.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['python', 'cpp', 'bash', 'yaml', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;