import { test, expect } from '@playwright/test'

const conversationCases = [
  {
    id: '001',
    input: 'Hi',
    expected: 'How can I help you today?',
  },
  {
    id: '002',
    input: 'HELLO!',
    expected: 'How can I help you today?',
  },
  {
    id: '003',
    input: 'Hey',
    expected: 'How can I help you today?',
  },
  {
    id: '004',
    input: 'How are you?',
    expected: "I'm fine, thank you for asking!",
  },
  {
    id: '005',
    input: 'How r u',
    expected: "I'm fine, thank you for asking!",
  },
  {
    id: '006',
    input: 'Hw r u?',
    expected: "I'm fine, thank you for asking!",
  },
  {
    id: '007',
    input: 'Hru',
    expected: "I'm fine, thank you for asking!",
  },
  {
    id: '008',
    input: 'Good morning',
    expected: 'Good morning!',
  },
  {
    id: '009',
    input: 'Good afternoon',
    expected: 'Good afternoon!',
  },
  {
    id: '010',
    input: 'Good evening',
    expected: 'Good evening!',
  },
  {
    id: '011',
    input: 'I am fine',
    expected: 'Glad to hear that!',
  },
  {
    id: '012',
    input: 'Thank you',
    expected: "You're welcome!",
  },
  {
    id: '013',
    input: 'What is your name?',
    expected: "I'm Aadi's automated Portfolio Assistant",
  },
  {
    id: '014',
    input: 'Bye',
    expected: 'Goodbye!',
  },
]

test.describe('Portfolio Chatbot Conversation Tests', () => {

  test.beforeEach(async ({ page }) => {

    await page.goto('/')

    await page.getByRole('button', {
      name: 'Open portfolio assistant',
      exact: true,
    }).click()

    await expect(
      page.getByRole('textbox', {
        name: 'Ask a question',
      })
    ).toBeVisible()

  })

  for (const { id, input, expected } of conversationCases) {

    test(`TC_CONV_${id} - Verify response to "${input}"`, async ({
      page,
    }) => {

      const questionInput = page.getByRole('textbox', {
        name: 'Ask a question',
      })

      const conversation = page.getByRole('log', {
        name: 'Conversation',
      })

      await questionInput.fill(input)

      await page.getByRole('button', {
        name: 'Send question',
        exact: true,
      }).click()

      await expect(
        conversation.getByText(input, { exact: true })
      ).toBeVisible()

      await expect(
        conversation.getByText(expected, { exact: false })
      ).toBeVisible()

      await expect(questionInput).toHaveValue('')

      await expect(conversation).not.toContainText(
        "I don't have a predefined answer"
      )

    })

  }

  test('TC_CONV_015 - Verify multi-turn conversation', async ({
    page,
  }) => {

    const input = page.getByRole('textbox', {
      name: 'Ask a question',
    })

    const conversation = page.getByRole('log', {
      name: 'Conversation',
    })

    const sendButton = page.getByRole('button', {
      name: 'Send question',
      exact: true,
    })

    const messages = [
      ['Hi', 'How can I help you today?'],
      ['How r u', "I'm fine, thank you for asking!"],
      ['I am fine', 'Glad to hear that!'],
      ['Thank you', "You're welcome!"],
    ]

    for (const [question, response] of messages) {

      await input.fill(question)

      await sendButton.click()

      await expect(
        conversation.getByText(response, {
          exact: false,
        })
      ).toBeVisible()

    }

    await expect(conversation).not.toContainText(
      "I don't have a predefined answer"
    )

  })

})