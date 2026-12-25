import { test, expect } from './fixtures/testFixtures.js'

test.describe('Portfolio Responsive Layout Tests', () => {

  // Common Test Setup

  test.beforeEach(async ({ portfolioPage }) => {

    await portfolioPage.goto()

  })


  // TC_RESP_001

  test('TC_RESP_001 - Verify no horizontal page overflow', async ({
    page,
  }) => {

    const dimensions = await page.evaluate(() => ({

      viewportWidth: window.innerWidth,

      pageWidth: document.documentElement.scrollWidth,

    }))

    // Allow One Pixel for Browser Rounding

    expect(dimensions.pageWidth).toBeLessThanOrEqual(
      dimensions.viewportWidth + 1
    )

  })


  // TC_RESP_002

  test('TC_RESP_002 - Verify profile image and action buttons fit horizontally', async ({
    portfolioPage,
  }) => {

    // Locate Visible Profile Picture Containers

    const profileContainer = portfolioPage
      .getSection('home')
      .locator('.profile-picture')

    const profileFrame = portfolioPage
      .getSection('home')
      .locator('.profile-image')

    // Verify Profile Photograph Is Visible

    await expect(
      portfolioPage.profileImage
    ).toBeVisible()

    // Verify Intentional Image Cropping

    await expect(profileFrame).toHaveCSS(
      'overflow-x',
      'hidden'
    )

    await expect(profileFrame).toHaveCSS(
      'overflow-y',
      'hidden'
    )

    // Validate Visible UI Element Boundaries

    const elements = [

      profileContainer,

      profileFrame,

      portfolioPage.exploreWorkButton,

      portfolioPage.githubProfileLink,

      portfolioPage.downloadResumeButton,

    ]

    for (const element of elements) {

      await expect(element).toBeVisible()

      const dimensions = await element.evaluate(node => {

        const rect = node.getBoundingClientRect()

        return {

          left: rect.left,

          right: rect.right,

          viewportWidth: window.innerWidth,

        }

      })

      expect(dimensions.left).toBeGreaterThanOrEqual(-1)

      expect(dimensions.right).toBeLessThanOrEqual(
        dimensions.viewportWidth + 1
      )

    }

  })


  // TC_RESP_003

  test('TC_RESP_003 - Verify chatbot fits within the viewport', async ({
    chatbotPage,
  }) => {

    await chatbotPage.openChatbot()

    await expect(
      chatbotPage.chatbot
    ).toBeVisible()

    const dimensions = await chatbotPage.chatbot.evaluate(node => {

      const rect = node.getBoundingClientRect()

      return {

        left: rect.left,

        right: rect.right,

        top: rect.top,

        bottom: rect.bottom,

        viewportWidth: window.innerWidth,

        viewportHeight: window.innerHeight,

      }

    })

    // Validate Horizontal Boundaries

    expect(dimensions.left).toBeGreaterThanOrEqual(-1)

    expect(dimensions.right).toBeLessThanOrEqual(
      dimensions.viewportWidth + 1
    )

    // Validate Vertical Boundaries

    expect(dimensions.top).toBeGreaterThanOrEqual(-1)

    expect(dimensions.bottom).toBeLessThanOrEqual(
      dimensions.viewportHeight + 1
    )

    await chatbotPage.closeChatbot()

  })


  // TC_RESP_004

  test('TC_RESP_004 - Verify contact submit button is accessible', async ({
    chatbotPage,
  }) => {

    await chatbotPage.openChatbot()

    await chatbotPage.openContactTab()

    await expect(
      chatbotPage.nameInput
    ).toBeVisible()

    await expect(
      chatbotPage.emailInput
    ).toBeVisible()

    await expect(
      chatbotPage.messageInput
    ).toBeVisible()

    // Scroll to Submit Button

    await chatbotPage.sendMessageButton.scrollIntoViewIfNeeded()

    await expect(
      chatbotPage.sendMessageButton
    ).toBeInViewport()

    await expect(
      chatbotPage.sendMessageButton
    ).toBeEnabled()

    // Verify Clickability Without Actual Submission

    await chatbotPage.sendMessageButton.click({
      trial: true,
    })

  })


  // TC_RESP_005

  test('TC_RESP_005 - Verify responsive navigation behavior', async ({
    page,
    navbarPage,
  }) => {

    const viewportWidth = await page.evaluate(
      () => window.innerWidth
    )

    // Tailwind lg Breakpoint

    if (viewportWidth >= 1024) {

      // Desktop Navigation

      await expect(
        navbarPage.getNavigationLink('Home')
      ).toBeVisible()

      await expect(
        navbarPage.getNavigationLink('Contact')
      ).toBeVisible()

      await expect(
        navbarPage.openMenuButton
      ).toBeHidden()

    } else {

      // Mobile Navigation

      await expect(
        navbarPage.openMenuButton
      ).toBeVisible()

      await expect(
        navbarPage.getNavigationLink('Home')
      ).toBeHidden()

      await navbarPage.openMobileMenuIfRequired()

      await expect(
        navbarPage.getNavigationLink('Home')
      ).toBeVisible()

      await expect(
        navbarPage.getNavigationLink('Contact')
      ).toBeVisible()

      await navbarPage.closeMobileMenu()

      await expect(
        navbarPage.getNavigationLink('Home')
      ).toBeHidden()

    }

  })

})