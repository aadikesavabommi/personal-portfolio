import AxeBuilder from '@axe-core/playwright'

import { test, expect } from './fixtures/testFixtures.js'


// Common Accessibility Scan Configuration

const accessibilityTags = [

  'wcag2a',

  'wcag2aa',

  'wcag21a',

  'wcag21aa',

]


// Reusable Accessibility Scan Function

async function scanAccessibility(page, testInfo, selector) {

  let builder = new AxeBuilder({ page })

    .withTags(accessibilityTags)

  // Scan Specific Component When Provided

  if (selector) {

    builder = builder.include(selector)

  }

  // Execute Accessibility Scan

  const results = await builder.analyze()

  // Attach Accessibility Results to HTML Report

  await testInfo.attach('accessibility-scan-results', {

    body: JSON.stringify(results, null, 2),

    contentType: 'application/json',

  })

  // Log Accessibility Violations

  for (const violation of results.violations) {

    console.log({

      rule: violation.id,

      impact: violation.impact,

      description: violation.description,

      elements: violation.nodes.map(node => node.target),

    })

  }

  // Assert No Detected Violations

  expect(results.violations).toEqual([])

}


test.describe('Portfolio Accessibility Tests', () => {

  // Respect Reduced Motion During Accessibility Scans

  test.use({
    reducedMotion: 'reduce',
  })

  test.beforeEach(async ({
    page,
    portfolioPage,
  }) => {

    await portfolioPage.goto()

    // Wait for Document Fonts

    await page.evaluate(async () => {

      await document.fonts.ready

    })

  })


  // TC_A11Y_001

  test('TC_A11Y_001 - Verify portfolio page accessibility', async ({
    page,
  }, testInfo) => {

    await scanAccessibility(page, testInfo)

  })


  // TC_A11Y_002

  test('TC_A11Y_002 - Verify chatbot assistant accessibility', async ({
    page,
    chatbotPage,
  }, testInfo) => {

    await chatbotPage.openChatbot()

    await expect(
      chatbotPage.chatbot
    ).toBeVisible()

    await scanAccessibility(

      page,

      testInfo,

      '#portfolio-chatbot'

    )

  })


  // TC_A11Y_003

  test('TC_A11Y_003 - Verify chatbot contact form accessibility', async ({
    page,
    chatbotPage,
  }, testInfo) => {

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

    await scanAccessibility(

      page,

      testInfo,

      '#portfolio-chatbot'

    )

  })


  // TC_A11Y_004

  test('TC_A11Y_004 - Verify project modal accessibility', async ({
    page,
    projectsPage,
  }, testInfo) => {

    await projectsPage.openProjectDetails(
      'AI-Powered Test Automation Platform'
    )

    await expect(
      projectsPage.modal
    ).toBeVisible()

    await scanAccessibility(

      page,

      testInfo,

      'dialog[open]'

    )

  })


  // TC_A11Y_005

  test('TC_A11Y_005 - Verify chatbot keyboard accessibility and focus restoration', async ({
    page,
    chatbotPage,
  }) => {

    // Focus Chatbot Launcher

    await chatbotPage.launchButton.focus()

    await expect(
      chatbotPage.launchButton
    ).toBeFocused()

    // Open Using Keyboard

    await page.keyboard.press('Enter')

    await expect(
      chatbotPage.chatbot
    ).toBeVisible()

    // Verify Focus Moves to Close Button

    await expect(
      chatbotPage.closeButton
    ).toBeFocused()

    // Close Using Keyboard

    await page.keyboard.press('Escape')

    await expect(
      chatbotPage.chatbot
    ).toBeHidden()

    // Verify Focus Returns to Launcher

    await expect(
      chatbotPage.launchButton
    ).toBeFocused()

  })

})