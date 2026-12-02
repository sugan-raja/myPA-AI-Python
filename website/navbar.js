// @ts-check

/** @type {import('@docusaurus/theme-common').Navbar} */
const navbar = {
  title: 'Taskmate AI',
  logo: {alt: '', src: 'img/taskmate.svg'},
  items: [
    {type: 'docSidebar', sidebarId: 'docsSidebar', label: 'Docs', position: 'left'},
    {to: '/docs/demo', label: 'Demo', position: 'left'},
    {
      href: 'https://github.com/sugan-raja/myPA-AI-Python',
      label: 'GitHub',
      position: 'right',
    },
  ],
};

export default navbar;
