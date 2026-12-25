export class PortfolioPage {

  constructor(page) {

    this.page = page

    // Main Page Locators

    this.mainContent = page.getByRole('main')

    this.mainHeading = page.getByRole('heading', {
      level: 1,
    })

    this.professionalTitle = page.getByRole('heading', {
      name: 'Software Engineer | Test & Automation',
      exact: true,
    })

    this.profileImage = page.getByRole('img', {
      name: 'Aadi Kesava Reddy Bommi',
      exact: true,
    })

    // Hero Section Links

    this.exploreWorkButton = page.getByRole('link', {
      name: 'Explore My Work',
      exact: true,
    })

    this.githubProfileLink = page.getByRole('link', {
      name: 'GitHub Profile',
      exact: true,
    })

    this.downloadResumeButton = page.getByRole('link', {
      name: 'Download Resume',
      exact: true,
    })

    // Portfolio Sections

    this.sections = [
      'home',
      'about',
      'experience',
      'skills',
      'projects',
      'certifications',
      'education',
      'contact',
    ]

  }

  // Navigate to Portfolio

  async goto() {

    await this.page.goto('/')

  }

  // Retrieve Page Title

  async getPageTitle() {

    return this.page.title()

  }

  // Retrieve Portfolio Section

  getSection(sectionId) {

    return this.page.locator(`#${sectionId}`)

  }

  // Navigate to Projects

  async exploreProjects() {

    await this.exploreWorkButton.click()

  }

  // Scroll to a Specific Section

  async scrollToSection(sectionId) {

    await this.getSection(sectionId).scrollIntoViewIfNeeded()

  }

  // Retrieve Profile Image Width

  async getProfileImageWidth() {

    return this.profileImage.evaluate(image => image.naturalWidth)

  }

  // Retrieve GitHub URL

  async getGitHubURL() {

    return this.githubProfileLink.getAttribute('href')

  }

  // Retrieve Resume URL

  async getResumeURL() {

    return this.downloadResumeButton.getAttribute('href')

  }

  // Download Resume

  async downloadResume() {

    const downloadPromise = this.page.waitForEvent('download')

    await this.downloadResumeButton.click()

    return downloadPromise

  }

}