import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Sidebar principal del manual de usuario
  manualSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: '📧 Introducción',
    },
    {
      type: 'category',
      label: '🌟 Primeros Pasos',
      collapsed: false,
      items: [
        'primeros-pasos/login',
        'primeros-pasos/interfaz',
      ],
    },
    {
      type: 'category',
      label: '📨 Gestión de Consultas',
      collapsed: false,
      items: [
        'gestion-consultas/ver-lista',
        'gestion-consultas/responder',
        'gestion-consultas/asignar',
        'gestion-consultas/cerrar',
      ],
    },
    {
      type: 'category',
      label: '📝 Plantillas de Respuesta',
      collapsed: false,
      items: [
        'plantillas/crear',
        'plantillas/usar',
      ],
    },
    {
      type: 'category',
      label: '📊 Dashboard y Reportes',
      collapsed: false,
      items: [
        'dashboard/metricas',
        'dashboard/reportes',
      ],
    },
  ],
};

export default sidebars;
