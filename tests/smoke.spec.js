import { test, expect } from './fixtures/testFixtures.js'

test.describe('Portfolio Smoke Tests', () => {

  // Common Test Setup

  test.beforeEach(async ({ portfolioPage }) => {

    await portfolioPage.goto()

  })


  // TC_SMOKE_001

  test('TC_SMOKE_001 - Verify portfolio page title', async ({
    page,
    portfolioPage,
  }) => {

    await expect(page).toHaveTitle(
      /Aadi Kesava Reddy Bommi/i
    )

    await expect(
      portfolioPage.mainContent
    ).toBeVisible()

  })


  // TC_SMOKE_002

  test('TC_SMOKE_002 - Verify professional introduction', async ({
    portfolioPage,
  }) => {

    await expect(
      portfolioPage.mainHeading
    ).toContainText(/Aadi Kesava Reddy\s*Bommi/i)

    await expect(
      portfolioPage.professionalTitle
    ).toBeVisible()

    await expect(
      portfolioPage.exploreWorkButton
    ).toBeVisible()

  })


  // TC_SMOKE_003

  test('TC_SMOKE_003 - Verify profile image loads successfully', async ({
    portfolioPage,
  }) => {

    await expect(
      portfolioPage.profileImage
    ).toBeVisible()

    await expect.poll(async () => {

      return portfolioPage.getProfileImageWidth()

    }).toBeGreaterThan(0)

  })


  // TC_SMOKE_004

  test('TC_SMOKE_004 - Verify main portfolio sections exist', async ({
    portfolioPage,
  }) => {

    for (const section of portfolioPage.sections) {

      await expect(
        portfolioPage.getSection(section)
      ).toHaveCount(1)

    }

  })


  // TC_SMOKE_005

  test('TC_SMOKE_005 - Verify chatbot opens and closes', async ({
    chatbotPage,
  }) => {

    await expect(
      chatbotPage.launchButton
    ).toBeVisible()

    await chatbotPage.openChatbot()

    await expect(
      chatbotPage.chatbot
    ).toBeVisible()

    await expect(
      chatbotPage.assistantTab
    ).toBeVisible()

    await expect(
      chatbotPage.contactTab
    ).toBeVisible()

    await chatbotPage.closeChatbot()

    await expect(
      chatbotPage.chatbot
    ).toBeHidden()

  })

})