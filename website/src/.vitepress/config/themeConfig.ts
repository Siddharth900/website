import type { DefaultTheme } from 'vitepress'

import nav from './navigation/navbar'
import sidebar from './navigation/sidebar'

const themeConfig: DefaultTheme.Config = {
  logo: {
    src: '/img/logo-cake.png',
    width: 24,
    height: 24,
  },

  nav,
  sidebar,

  outline: [2, 3],

  socialLinks: [
    {
      icon: 'instagram',
      link: 'https://instagram.com/rkcakeshop',
      ariaLabel: 'Instagram Page',
    },
    {
      icon: 'facebook',
      link: 'https://facebook.com/rkcakeshop',
      ariaLabel: 'Facebook Page',
    },
    {
      icon: 'x',
      link: 'https://twitter.com/rkcakeshop',
      ariaLabel: 'X Page',
    },
  ],

  footer: {
    message: '<a href="/privacy/">Privacy policy</a> <span class="divider">|</span> <a href="/terms/">Terms of service</a> <span class="divider">|</span> Fresh cakes delivered daily',
    copyright: `Copyright © ${new Date().getFullYear()} RK Cake Shop. All rights reserved.`,
  },

  editLink: {
    pattern: 'https://github.com/rkcakeshop/website/edit/main/website/src/:path',
    text: 'Suggest improvements',
  },

  lastUpdated: {
    text: 'Last updated',
    formatOptions: {
      forceLocale: true,
      dateStyle: 'long',
      timeStyle: 'short',
    },
  },

  search: {
    provider: 'local',
  },
}

export default themeConfig
