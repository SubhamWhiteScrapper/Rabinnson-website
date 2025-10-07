import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
    },
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'getting-started/installation',
        'getting-started/project-structure',
      ],
    },
    {
      type: 'category',
      label: 'Layout Structure',
      items: [
        'layout-structure/dark-layout',
        'layout-structure/light-layout',
      ],
    },
  ],
};

export default sidebars;
