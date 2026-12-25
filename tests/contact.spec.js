import { test, expect } from './fixtures/testFixtures.js'

const FORM_ENDPOINT = 'https://formspree.io/f/xqpbwebg'

// Reusable Test Data

const validData = {

  name: 'Automation Test Recruiter',

  email: 'recruiter@example.com',

  message: 'Automated portfolio contact form test.',

}


// Helper: Mock API Response

async function mockFormspree(page, status, body) {

  await page.route(FORM_ENDPOINT, async route => {

    await route.fulfill({

      status,

      contentType: 'application/json',

      headers: {
        'Access-Control-Allow-Origin': '*',
      },

      body: JSON.stringify(body),

    })

  })

}


// Contact Form Test Suite

test.describe('Portfolio Contact Form Tests', () => {

  test.beforeEach(async ({
    portfolioPage,
    chatbotPage,
  }) => {

    await portfolioPage.goto()

    await chatbotPage.openChatbot()

    await chatbotPage.openContactTab()

  })


  // TC_CONTACT_001

  test('TC_CONTACT_001 - Verify successful form submission', async ({
    page,
    chatbotPage,
  }) => {

    await mockFormspree(page, 200, {
      ok: true,
    })

    await chatbotPage.fillContactForm(

      validData.name,

      validData.email,

      validData.message

    )

    // Capture Outgoing API Request

    const requestPromise = page.waitForRequest(request =>
      request.url() === FORM_ENDPOINT &&
      request.method() === 'POST'
    )

    await chatbotPage.submitContactForm()

    const request = await requestPromise

    // Validate HTTP Method

    expect(request.method()).toBe('POST')

    // Validate Request Content

    const payload = request.postData()

    expect(payload).toContain(validData.name)

    expect(payload).toContain(validData.email)

    expect(payload).toContain(validData.message)

    expect(payload).toContain('New Portfolio Chatbot Inquiry')

    // Validate Success Message

    await expect(
      chatbotPage.successMessage
    ).toContainText(
      'Your message has been submitted successfully'
    )

    // Verify Form Reset

    await expect(
      chatbotPage.nameInput
    ).toHaveValue('')

    await expect(
      chatbotPage.emailInput
    ).toHaveValue('')

    await expect(
      chatbotPage.messageInput
    ).toHaveValue('')

  })


  // Data-Driven API Failure Scenarios

  const errorScenarios = [

    {
      id: '002',
      status: 400,
      description: 'Bad Request',
    },

    {
      id: '003',
      status: 429,
      description: 'Too Many Requests',
    },

    {
      id: '004',
      status: 500,
      description: 'Internal Server Error',
    },

  ]


  // TC_CONTACT_002 to TC_CONTACT_004

  for (const scenario of errorScenarios) {

    test(`TC_CONTACT_${scenario.id} - Verify HTTP ${scenario.status} handling`, async ({
      page,
      chatbotPage,
    }) => {

      await mockFormspree(page, scenario.status, {

        error: scenario.description,

      })

      await chatbotPage.fillContactForm(

        validData.name,

        validData.email,

        validData.message

      )

      await chatbotPage.submitContactForm()

      // Validate Error Message

      await expect(
        chatbotPage.errorMessage
      ).toContainText(
        'Unable to confirm your submission'
      )

      // Verify Existing Data Is Preserved

      await expect(
        chatbotPage.nameInput
      ).toHaveValue(validData.name)

      await expect(
        chatbotPage.emailInput
      ).toHaveValue(validData.email)

      await expect(
        chatbotPage.messageInput
      ).toHaveValue(validData.message)

      // Verify User Can Retry

      await expect(
        chatbotPage.sendMessageButton
      ).toBeEnabled()

    })

  }


  // TC_CONTACT_005

  test('TC_CONTACT_005 - Verify network failure handling', async ({
    page,
    chatbotPage,
  }) => {

    // Simulate Network Failure

    await page.route(FORM_ENDPOINT, route =>

      route.abort('failed')

    )

    await chatbotPage.fillContactForm(

      validData.name,

      validData.email,

      validData.message

    )

    await chatbotPage.submitContactForm()

    await expect(
      chatbotPage.errorMessage
    ).toContainText(
      'Unable to confirm your submission'
    )

    await expect(
      chatbotPage.sendMessageButton
    ).toBeEnabled()

  })


  // TC_CONTACT_006

  test('TC_CONTACT_006 - Verify required field validation', async ({
    page,
    chatbotPage,
  }) => {

    let requestCount = 0

    page.on('request', request => {

      if (request.url() === FORM_ENDPOINT) {

        requestCount++

      }

    })

    await chatbotPage.submitContactForm()

    // Check Native Browser Validation

    const isNameMissing = await chatbotPage.nameInput.evaluate(

      input => input.validity.valueMissing

    )

    const isEmailMissing = await chatbotPage.emailInput.evaluate(

      input => input.validity.valueMissing

    )

    const isMessageMissing = await chatbotPage.messageInput.evaluate(

      input => input.validity.valueMissing

    )

    expect(isNameMissing).toBe(true)

    expect(isEmailMissing).toBe(true)

    expect(isMessageMissing).toBe(true)

    expect(requestCount).toBe(0)

    await expect(
      chatbotPage.successMessage
    ).toBeHidden()

  })


  // TC_CONTACT_007

  test('TC_CONTACT_007 - Verify invalid email validation', async ({
    page,
    chatbotPage,
  }) => {

    let requestCount = 0

    page.on('request', request => {

      if (request.url() === FORM_ENDPOINT) {

        requestCount++

      }

    })

    await chatbotPage.fillContactForm(

      validData.name,

      'invalid-email',

      validData.message

    )

    await chatbotPage.submitContactForm()

    const isInvalidEmail = await chatbotPage.emailInput.evaluate(

      input => input.validity.typeMismatch

    )

    expect(isInvalidEmail).toBe(true)

    expect(requestCount).toBe(0)

    await expect(
      chatbotPage.successMessage
    ).toBeHidden()

  })


  // TC_CONTACT_008

  test('TC_CONTACT_008 - Verify whitespace validation', async ({
    page,
    chatbotPage,
  }) => {

    let requestCount = 0

    page.on('request', request => {

      if (request.url() === FORM_ENDPOINT) {

        requestCount++

      }

    })

    await chatbotPage.fillContactForm(

      '   ',

      validData.email,

      '   '

    )

    await chatbotPage.submitContactForm()

    await expect(
      chatbotPage.errorMessage
    ).toContainText(
      'Please complete all required fields'
    )

    expect(requestCount).toBe(0)

  })


  // TC_CONTACT_009

  test('TC_CONTACT_009 - Verify loading state and submission protection', async ({
    page,
    chatbotPage,
  }) => {

    let releaseResponse

    let requestCount = 0

    // Hold Mock Response Until Loading State Is Verified

    const responseGate = new Promise(resolve => {

      releaseResponse = resolve

    })

    await page.route(FORM_ENDPOINT, async route => {

      requestCount++

      await responseGate

      await route.fulfill({

        status: 200,

        contentType: 'application/json',

        headers: {
          'Access-Control-Allow-Origin': '*',
        },

        body: JSON.stringify({
          ok: true,
        }),

      })

    })

    await chatbotPage.fillContactForm(

      validData.name,

      validData.email,

      validData.message

    )

    try {

      await chatbotPage.submitContactForm()

      const loadingButton = chatbotPage.chatbot.getByRole(
        'button',
        {
          name: 'Sending...',
          exact: true,
        }
      )

      await expect(loadingButton).toBeVisible()

      await expect(loadingButton).toBeDisabled()

    } finally {

      // Release Response Even If Assertion Fails

      releaseResponse()

    }

    await expect(
      chatbotPage.successMessage
    ).toBeVisible()

    expect(requestCount).toBe(1)

  })

})