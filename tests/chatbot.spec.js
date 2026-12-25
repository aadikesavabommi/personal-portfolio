import { test, expect } from './fixtures/testFixtures.js'

test.describe('Portfolio Chatbot Tests', () => {

  // Common Test Setup

  test.beforeEach(async ({
    portfolioPage,
    chatbotPage,
  }) => {

    await portfolioPage.goto()

    await chatbotPage.openChatbot()

  })


  // Data-Driven Chatbot Questions

  const questions = [

    {
      id: '001',
      question: 'Who is Aadi?',
      expected: /Software Engineer with professional experience/i,
      linkName: 'Learn More About Aadi',
      href: '#about',
    },

    {
      id: '002',
      question: 'Work experience',
      expected: /previously worked at Cisco Systems/i,
      linkName: 'View Professional Experience',
      href: '#experience',
    },

    {
      id: '003',
      question: 'Technical skills',
      expected: /technical skills include Python/i,
      linkName: 'Explore Skills',
      href: '#skills',
    },

    {
      id: '004',
      question: 'Projects',
      expected: /developed projects involving AI-powered test automation/i,
      linkName: 'Explore Projects',
      href: '#projects',
    },

    {
      id: '005',
      question: 'Certifications',
      expected: /Cisco Certified Network Associate/i,
      linkName: 'View Certifications',
      href: '#certifications',
    },

    {
      id: '006',
      question: 'Job availability',
      expected: /open to professional opportunities/i,
    },

    {
      id: '007',
      question: 'Download resume',
      expected: /download Aadi's professional resume/i,
      linkName: 'Download Resume',
      href: '/Aadi_Kesava_Reddy_Bommi_Resume.pdf',
    },

  ]


  // TC_CHAT_001 to TC_CHAT_007

  for (const item of questions) {

    test(`TC_CHAT_${item.id} - Verify ${item.question} response`, async ({
      chatbotPage,
    }) => {

      await chatbotPage.selectSuggestedQuestion(item.question)

      await expect(
        chatbotPage.conversation.getByText(item.question, {
          exact: true,
        })
      ).toBeVisible()

      await expect(
        chatbotPage.conversation
      ).toContainText(item.expected)

      // Validate Response Link When Available

      if (item.linkName) {

        await expect(
          chatbotPage.conversation.getByRole('link', {
            name: item.linkName,
            exact: true,
          })
        ).toHaveAttribute('href', item.href)

      }

    })

  }


  // TC_CHAT_008

  test('TC_CHAT_008 - Verify manually entered question', async ({
    chatbotPage,
  }) => {

    const question = 'Tell me about your experience'

    await chatbotPage.askQuestion(question)

    await expect(
      chatbotPage.conversation.getByText(question, {
        exact: true,
      })
    ).toBeVisible()

    await expect(
      chatbotPage.conversation
    ).toContainText(/previously worked at Cisco Systems/i)

    // Input should be cleared after submission

    await expect(
      chatbotPage.questionInput
    ).toHaveValue('')

  })


  // TC_CHAT_009

  test('TC_CHAT_009 - Verify unknown question handling', async ({
    chatbotPage,
  }) => {

    await chatbotPage.askQuestion(
      'What is the weather on Mars?'
    )

    await expect(
      chatbotPage.conversation
    ).toContainText(
      /I don't have a predefined answer/i
    )

  })


  // TC_CHAT_010

  test('TC_CHAT_010 - Verify empty and whitespace input validation', async ({
    chatbotPage,
  }) => {

    // Empty Input

    await expect(
      chatbotPage.sendQuestionButton
    ).toBeDisabled()

    // Whitespace Input

    await chatbotPage.questionInput.fill('   ')

    await expect(
      chatbotPage.sendQuestionButton
    ).toBeDisabled()

    // Valid Input

    await chatbotPage.questionInput.fill('Hello')

    await expect(
      chatbotPage.sendQuestionButton
    ).toBeEnabled()

  })


  // TC_CHAT_011

  test('TC_CHAT_011 - Verify tab switching and conversation retention', async ({
    chatbotPage,
  }) => {

    await chatbotPage.askQuestion('Tell me about Cisco')

    await expect(
      chatbotPage.conversation
    ).toContainText(/previously worked at Cisco Systems/i)

    // Switch to Contact Tab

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

    // Switch Back to Assistant

    await chatbotPage.openAssistantTab()

    await expect(
      chatbotPage.conversation
    ).toContainText(/previously worked at Cisco Systems/i)

  })


  // TC_CHAT_012

  test('TC_CHAT_012 - Verify Escape key closes chatbot', async ({
    page,
    chatbotPage,
  }) => {

    await expect(
      chatbotPage.chatbot
    ).toBeVisible()

    await page.keyboard.press('Escape')

    await expect(
      chatbotPage.chatbot
    ).toBeHidden()

    await expect(
      chatbotPage.launchButton
    ).toBeVisible()

  })

})