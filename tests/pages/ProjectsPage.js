export class ProjectsPage {

  constructor(page) {

    this.page = page

    // Projects Section

    this.projectsSection = page.locator('#projects')

    this.projectCards = this.projectsSection.getByRole('article')

    this.allFilter = this.projectsSection.getByRole('button', {
      name: 'All',
      exact: true,
    })

    // Repository Link

    this.allRepositoriesLink = this.projectsSection.getByRole('link', {
      name: 'View All GitHub Repositories',
      exact: true,
    })

    // Project Modal

    this.modal = page.getByRole('dialog')

    this.closeModalButton = this.modal.getByRole('button', {
      name: 'Close project details',
      exact: true,
    })

    this.footerCloseButton = this.modal.getByRole('button', {
      name: 'Close',
      exact: true,
    })

    this.modalRepositoryLink = this.modal.getByRole('link', {
      name: 'View GitHub Repository',
      exact: true,
    })

  }

  // Retrieve Project Card

  getProjectCard(title) {

    return this.projectCards.filter({

      has: this.page.getByRole('heading', {
        name: title,
        level: 3,
        exact: true,
      }),

    })

  }

  // Retrieve Category Filter

  getCategoryFilter(category) {

    return this.projectsSection.getByRole('button', {
      name: category,
      exact: true,
    })

  }

  // Filter Projects

  async filterProjects(category) {

    await this.getCategoryFilter(category).click()

  }

  // Open Project Details

  async openProjectDetails(title) {

    await this.getProjectCard(title).getByRole('button', {
      name: 'View Details',
      exact: true,
    }).click()

  }

  // Retrieve Project Repository

  getProjectRepository(title) {

    return this.getProjectCard(title).getByRole('link', {
      name: 'View Repository',
      exact: true,
    })

  }

  // Close Modal Using Header Button

  async closeProjectDetails() {

    await this.closeModalButton.click()

  }

  // Close Modal Using Footer Button

  async closeUsingFooter() {

    await this.footerCloseButton.click()

  }

  // Scroll to Projects Section

  async scrollToProjects() {

    await this.projectsSection.scrollIntoViewIfNeeded()

  }

}