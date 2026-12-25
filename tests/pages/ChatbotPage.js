export class ChatbotPage {

  constructor(page) {

    this.page = page

    // Main Chatbot Locators

    this.launchButton = page.getByRole('button', {
      name: 'Open portfolio assistant',
      exact: true,
    })

    this.chatbot = page.getByRole('region', {
      name: 'Portfolio chatbot',
      exact: true,
    })

    this.closeButton = this.chatbot.getByRole('button', {
      name: 'Close chatbot',
      exact: true,
    })

    // Chatbot Navigation

    this.assistantTab = this.chatbot.getByRole('button', {
      name: 'Ask Assistant',
      exact: true,
    })

    this.contactTab = this.chatbot.getByRole('button', {
      name: 'Contact Aadi',
      exact: true,
    })

    // Assistant Locators

    this.questionInput = this.chatbot.getByRole('textbox', {
      name: 'Ask a question',
      exact: true,
    })

    this.sendQuestionButton = this.chatbot.getByRole('button', {
      name: 'Send question',
      exact: true,
    })

    this.conversation = this.chatbot.getByRole('log', {
      name: 'Conversation',
      exact: true,
    })

    // Contact Form Locators

    this.nameInput = this.chatbot.getByLabel('Your Name', {
      exact: true,
    })

    this.emailInput = this.chatbot.getByLabel('Email Address', {
      exact: true,
    })

    this.messageInput = this.chatbot.getByLabel('Your Message', {
      exact: true,
    })

    this.sendMessageButton = this.chatbot.getByRole('button', {
      name: 'Send Message',
      exact: true,
    })

    // Submission Status

    this.successMessage = this.chatbot.getByRole('status')

    this.errorMessage = this.chatbot.getByRole('alert')

  }

  // Open Chatbot

  async openChatbot() {

    await this.launchButton.click()

  }

  // Close Chatbot

  async closeChatbot() {

    await this.closeButton.click()

  }

  // Open Assistant Tab

  async openAssistantTab() {

    await this.assistantTab.click()

  }

  // Open Contact Tab

  async openContactTab() {

    await this.contactTab.click()

  }

  // Ask a Question

  async askQuestion(question) {

    await this.questionInput.fill(question)

    await this.sendQuestionButton.click()

  }

  // Select Suggested Question

  async selectSuggestedQuestion(question) {

    await this.chatbot.getByRole('button', {
      name: question,
      exact: true,
    }).click()

  }

  // Fill Contact Form

  async fillContactForm(name, email, message) {

    await this.nameInput.fill(name)

    await this.emailInput.fill(email)

    await this.messageInput.fill(message)

  }

  // Submit Contact Form

  async submitContactForm() {

    await this.sendMessageButton.click()

  }

}