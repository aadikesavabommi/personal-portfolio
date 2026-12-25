export class NavbarPage {

  constructor(page) {

    this.page = page

    // Main Navigation

    this.header = page.getByRole('banner')

    this.navbar = this.header.getByRole('navigation')

    // Mobile Menu Buttons

    this.openMenuButton = this.navbar.getByRole('button', {
      name: 'Open menu',
      exact: true,
    })

    this.closeMenuButton = this.navbar.getByRole('button', {
      name: 'Close menu',
      exact: true,
    })

    // GitHub Link

    this.githubLink = this.header.getByRole('link', {
      name: 'GitHub',
      exact: true,
    })

  }

  // Retrieve Navigation Link

  getNavigationLink(sectionName) {

    return this.header.getByRole('link', {
      name: sectionName,
      exact: true,
    })

  }

  // Wait for Navigation to Be Ready

  async waitForNavigationReady() {

    await this.navbar.waitFor({
      state: 'visible',
    })

    // Wait for Desktop Navigation or Mobile Menu

    await this.openMenuButton

      .or(this.closeMenuButton)

      .or(this.getNavigationLink('Home'))

      .first()

      .waitFor({
        state: 'visible',
      })

  }

  // Open Mobile Menu When Required

  async openMobileMenuIfRequired() {

    await this.waitForNavigationReady()

    if (await this.openMenuButton.isVisible()) {

      await this.openMenuButton.click()

      // Confirm Mobile Menu Has Opened

      await this.closeMenuButton.waitFor({
        state: 'visible',
      })

    }

  }

  // Navigate to Portfolio Section

  async navigateTo(sectionName) {

    await this.openMobileMenuIfRequired()

    const navigationLink = this.getNavigationLink(sectionName)

    // Wait Until Target Link Is Ready

    await navigationLink.waitFor({
      state: 'visible',
    })

    await navigationLink.click()

  }

  // Close Mobile Menu

  async closeMobileMenu() {

    await this.closeMenuButton.click()

    await this.openMenuButton.waitFor({
      state: 'visible',
    })

  }

}