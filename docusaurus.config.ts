import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Manual de Usuario - CRM Consultas',
  tagline: 'Sistema de Gestión de Consultas por Email',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://manual.solidaridadintergeneracional.es',
  baseUrl: '/',

  organizationName: 'Solidaridad Intergeneracional',
  projectName: 'crm-consultas-manual',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
      onBrokenMarkdownImages: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/', // Docs como página principal
        },
        blog: false, // Desactivar blog
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.jpg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Manual CRM Consultas',
      logo: {
        alt: 'Logo Solidaridad Intergeneracional',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'manualSidebar',
          position: 'left',
          label: '📚 Manual',
        },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentación',
          items: [
            {
              label: 'Introducción',
              to: '/intro',
            },
            {
              label: 'Primeros Pasos',
              to: '/category/primeros-pasos',
            },
            {
              label: 'Gestión de Consultas',
              to: '/category/gestion-consultas',
            },
          ],
        },
        {
          title: 'Recursos',
          items: [
            {
              label: 'Dashboard',
              to: '/category/dashboard',
            },
            {
              label: 'Plantillas',
              to: '/category/plantillas',
            },
            {
              label: 'FAQ',
              to: '/faq',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Solidaridad Intergeneracional. Todos los derechos reservados.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
    algolia: undefined, // Configurar después si se quiere búsqueda avanzada
  } satisfies Preset.ThemeConfig,
};

export default config;
