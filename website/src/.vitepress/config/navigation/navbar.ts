import type { DefaultTheme } from 'vitepress'

const nav: DefaultTheme.NavItem[] = [
  {
    text: 'Our Cakes',
    link: '/cakes/',
    activeMatch: '/cakes/',
  },
  {
    text: 'Categories',
    items: [
      { text: 'Birthday Cakes', link: '/cakes/birthday' },
      { text: 'Wedding Cakes', link: '/cakes/wedding' },
      { text: 'Anniversary Cakes', link: '/cakes/anniversary' },
      { text: 'Cupcakes', link: '/cakes/cupcakes' },
      { text: 'Specialty Cakes', link: '/cakes/specialty' },
    ]
  },
  {
    text: 'Custom Design',
    link: '/customize/',
    activeMatch: '/customize/',
  },
  {
    text: 'About',
    link: '/about/',
    activeMatch: '/about/',
  },
  {
    text: 'Contact',
    link: '/contact/',
    activeMatch: '/contact/',
  },
]

export default nav
