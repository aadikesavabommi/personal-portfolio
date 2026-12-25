import { readFile } from 'node:fs/promises'

import { test, expect } from './fixtures/testFixtures.js'

test.describe('Portfolio Navigation Tests', () => {

  test.beforeEach(async ({ portfolioPage }) => {

    await portfolioPage.goto()

  })


  // Parameterized Navigation Test Data

  const navigationSections = [
    { id: '001', name: 'Home', section: 'home' },
    { id: '002', name: 'About', section: 'about' },
    { id: '003', name: 'Experience', section: 'experience' },
    { id: '004', name: 'Skills', section: 'skills' },
    { id: '005', name: 'Projects', section: 'projects' },
    { id: '006', name: 'Certifications', section: 'certifications' },
    { id: '007', name: 'Education', section: 'education' },
    { id: '008', name: 'Contact', section: 'contact' },
  ]


  // TC_NAV_001 to TC_NAV_008

  for (const item of navigationSections) {

    test(`TC_NAV_${item.id} - Verify ${item.name} navigation`, async ({
      page,
      portfolioPage,
      navbarPage,
    }) => {

      await navbarPage.navigateTo(item.name)

      await expect(page).toHaveURL(
        new RegExp(`#${item.section}$`)
      )

      await expect(
        portfolioPage.getSection(item.section)
      ).toBeInViewport()

      await expect(
        navbarPage.closeMenuButton
      ).toBeHidden()

    })

  }


  // TC_NAV_009

  test('TC_NAV_009 - Verify GitHub profile link', async ({
    navbarPage,
    portfolioPage,
  }) => {

    await navbarPage.openMobileMenuIfRequired()

    await expect(
      navbarPage.githubLink
    ).toHaveAttribute(
      'href',
      'https://github.com/aadikesavabommi'
    )

    await expect(
      navbarPage.githubLink
    ).toHaveAttribute('target', '_blank')

    await expect(
      navbarPage.githubLink
    ).toHaveAttribute('rel', /noopener/)

    // Validate Hero GitHub Link

    expect(
      await portfolioPage.getGitHubURL()
    ).toBe(
      'https://github.com/aadikesavabommi'
    )

  })


  // TC_NAV_010

  test('TC_NAV_010 - Verify Explore My Work button', async ({
    page,
    portfolioPage,
  }) => {

    await portfolioPage.exploreProjects()

    await expect(page).toHaveURL(/#projects$/)

    await expect(
      portfolioPage.getSection('projects')
    ).toBeInViewport()

  })


  // TC_NAV_011

  test('TC_NAV_011 - Verify resume PDF download', async ({
    portfolioPage,
  }) => {

    const resumeURL = await portfolioPage.getResumeURL()

    expect(resumeURL).toBe(
      '/Aadi_Kesava_Reddy_Bommi_Resume.pdf'
    )

    const download = await portfolioPage.downloadResume()

    expect(download.suggestedFilename()).toBe(
      'Aadi_Kesava_Reddy_Bommi_Resume.pdf'
    )

    expect(
      await download.failure()
    ).toBeNull()

    // Verify Downloaded File Content

    const filePath = await download.path()

    const fileContent = await readFile(filePath)

    expect(fileContent.length).toBeGreaterThan(0)

    // Verify PDF File Signature

    expect(
      fileContent.subarray(0, 5).toString()
    ).toBe('%PDF-')

  })


  // TC_NAV_012

  test('TC_NAV_012 - Verify mobile menu functionality', async ({
    navbarPage,
  }) => {

    test.skip(
      !(await navbarPage.openMenuButton.isVisible()),
      'Mobile menu is applicable only to mobile layouts'
    )

    await expect(
      navbarPage.openMenuButton
    ).toHaveAttribute('aria-expanded', 'false')

    await navbarPage.openMobileMenuIfRequired()

    await expect(
      navbarPage.closeMenuButton
    ).toHaveAttribute('aria-expanded', 'true')

    await expect(
      navbarPage.getNavigationLink('About')
    ).toBeVisible()

    await expect(
      navbarPage.getNavigationLink('Contact')
    ).toBeVisible()

    await navbarPage.closeMobileMenu()

    await expect(
      navbarPage.openMenuButton
    ).toHaveAttribute('aria-expanded', 'false')

    await expect(
      navbarPage.getNavigationLink('About')
    ).toBeHidden()

  })

})