import { test as base, expect } from '@playwright/test'

import { PortfolioPage } from '../pages/PortfolioPage.js'
import { ChatbotPage } from '../pages/ChatbotPage.js'
import { NavbarPage } from '../pages/NavbarPage.js'
import { ProjectsPage } from '../pages/ProjectsPage.js'

export const test = base.extend({

  // Common Network Protection

  page: async ({ page }, use) => {

    await page.context().route(
      'https://formspree.io/**',
      route => route.abort()
    )

    await page.context().route(
      '**/_vercel/insights/**',
      route => route.abort()
    )

    await use(page)

  },

  // Portfolio Page Object

  portfolioPage: async ({ page }, use) => {

    await use(new PortfolioPage(page))

  },

  // Chatbot Page Object

  chatbotPage: async ({ page }, use) => {

    await use(new ChatbotPage(page))

  },

  // Navbar Page Object

  navbarPage: async ({ page }, use) => {

    await use(new NavbarPage(page))

  },

  // Projects Page Object

  projectsPage: async ({ page }, use) => {

    await use(new ProjectsPage(page))

  },

})

export { expect }