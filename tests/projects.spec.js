import { test, expect } from './fixtures/testFixtures.js'

const GITHUB_URL = 'https://github.com/aadikesavabommi'

// Data-Driven Project Information

const projects = [

  {
    title: 'AI-Powered Test Automation Platform',
    category: 'AI & Automation',
    repository: 'ai-powered-test-automation',
    architecture: 'FastAPI Backend Services',
    technology: 'FastAPI',
    result: '196 Tests | 98% Code Coverage',

    metrics: [
      '196',
      '98%',
      '100%',
      'Automated Test Cases',
      'Code Coverage',
      'Test Pass Rate',
    ],
  },

  {
    title: 'REST API Test Automation Framework',
    category: 'API Testing',
    repository: 'python-api-test-automation',
    architecture: 'Reusable Requests API Client',
    technology: 'Requests',
    result: '15 Tests Passed',
  },

  {
    title: 'Python Test Automation Framework',
    category: 'Software Testing',
    repository: 'python-test-automation-framework',
    architecture: 'Reusable Test Utilities',
    technology: 'Pytest',
    result: '100% Code Coverage',

    metrics: [
      '83',
      '100%',
      'Automated Test Cases',
      'Code Coverage',
    ],
  },

  {
    title: 'Playwright UI Test Automation',
    category: 'UI Testing',
    repository: 'playwright-ui-test-automation',
    architecture: 'Playwright Browser Automation',
    technology: 'Playwright',
    result: '71 Test Cases',
  },

  {
    title: 'Network Test Automation Framework',
    category: 'Network Automation',
    repository: 'network-test-automation-framework',
    architecture: 'YAML-Based Network Testbed',
    technology: 'Genie',
    result: '522 Test Cases',
  },

  {
    title: 'Database & ETL Test Automation',
    category: 'Data Testing',
    repository: 'database-etl-test-automation',
    architecture: 'PostgreSQL Database',
    technology: 'PostgreSQL',
    result: 'Data Quality Validation',
  },

  {
    title: 'Customer Review Sentiment Analysis',
    category: 'AI & Machine Learning',
    repository: 'customer-review-sentiment-analysis',
    architecture: 'Sentiment Classification',
    technology: 'NLP',
    result: 'Sentiment Classification',
  },

  // Portfolio End-to-End Test Automation Framework

  {
    title: 'Portfolio End-to-End Test Automation Framework',
    category: 'End-to-End Testing',
    repository: 'personal-portfolio',
    architecture: 'Page Object Model & Reusable Fixtures',
    technology: 'Axe-core',
    result: '332 Passed | 0 Failed (Initial CI Run)',

    ciUrl:
      'https://github.com/aadikesavabommi/personal-portfolio/actions',

    filterId: '020',
    modalId: '021',

    metrics: [
      '67',
      '332',
      '100%',
      'Unique Test Cases',
      'Passed Executions',
      'Executed Test Pass Rate',
    ],
  },

]


test.describe('Portfolio Project Tests', () => {

  // Common Test Setup

  test.beforeEach(async ({
    portfolioPage,
    projectsPage,
  }) => {

    await portfolioPage.goto()

    await projectsPage.scrollToProjects()

  })


  // TC_PROJECT_001

  test('TC_PROJECT_001 - Verify all project cards', async ({
    projectsPage,
  }) => {

    await expect(
      projectsPage.projectCards
    ).toHaveCount(projects.length)

    await expect(
      projectsPage.allFilter
    ).toHaveAttribute('aria-pressed', 'true')

    for (const project of projects) {

      const card = projectsPage.getProjectCard(project.title)

      await expect(card).toBeVisible()

      await expect(card).toContainText(project.category)

      await expect(card).toContainText(project.result)

      await expect(
        projectsPage.getProjectRepository(project.title)
      ).toHaveAttribute(
        'href',
        `${GITHUB_URL}/${project.repository}`
      )

      // Validate GitHub Actions CI Link

      if (project.ciUrl) {

        const ciLink = card.getByRole('link', {
          name: 'View CI Results',
          exact: true,
        })

        await expect(ciLink).toBeVisible()

        await expect(ciLink).toHaveAttribute(
          'href',
          project.ciUrl
        )

        await expect(ciLink).toHaveAttribute(
          'target',
          '_blank'
        )

        await expect(ciLink).toHaveAttribute(
          'rel',
          /noopener/
        )

      }

    }

    await expect(
      projectsPage.allRepositoriesLink
    ).toHaveAttribute(
      'href',
      `${GITHUB_URL}?tab=repositories`
    )

  })


  // TC_PROJECT_002 to TC_PROJECT_008
  // TC_PROJECT_020

  // Data-Driven Project Category Filtering

  for (const [index, project] of projects.entries()) {

    const testId =
      project.filterId ??
      String(index + 2).padStart(3, '0')

    test(`TC_PROJECT_${testId} - Verify ${project.category} filter`, async ({
      projectsPage,
    }) => {

      await projectsPage.filterProjects(project.category)

      await expect(
        projectsPage.projectCards
      ).toHaveCount(1)

      await expect(
        projectsPage.getProjectCard(project.title)
      ).toBeVisible()

      await expect(
        projectsPage.getCategoryFilter(project.category)
      ).toHaveAttribute('aria-pressed', 'true')

      await expect(
        projectsPage.allFilter
      ).toHaveAttribute('aria-pressed', 'false')

    })

  }


  // TC_PROJECT_009 to TC_PROJECT_015
  // TC_PROJECT_021

  // Data-Driven Project Modal Validation

  for (const [index, project] of projects.entries()) {

    const testId =
      project.modalId ??
      String(index + 9).padStart(3, '0')

    test(`TC_PROJECT_${testId} - Verify ${project.title} modal`, async ({
      projectsPage,
    }) => {

      await projectsPage.openProjectDetails(project.title)

      await expect(
        projectsPage.modal
      ).toBeVisible()

      await expect(
        projectsPage.modal
      ).toHaveAccessibleName(project.title)

      // Validate Common Modal Sections

      const headings = [

        'Project Overview',

        'Project Objective',

        'Technical Architecture',

        'Key Features & Achievements',

        'Technology Stack',

      ]

      for (const heading of headings) {

        await expect(
          projectsPage.modal.getByRole('heading', {
            name: heading,
            exact: true,
          })
        ).toBeVisible()

      }

      // Validate Architecture Content

      await expect(
        projectsPage.modal.getByText(project.architecture, {
          exact: true,
        }).first()
      ).toBeVisible()

      // Validate Technology Stack

      await expect(
        projectsPage.modal.getByText(project.technology, {
          exact: true,
        })
      ).toBeVisible()

      // Validate Metrics or Project Result

      if (project.metrics) {

        for (const metric of project.metrics) {

          await expect(
            projectsPage.modal.getByText(metric, {
              exact: true,
            })
          ).toBeVisible()

        }

      } else {

        await expect(
          projectsPage.modal
        ).toContainText(project.result)

      }

      // Validate GitHub Repository Link

      await expect(
        projectsPage.modalRepositoryLink
      ).toHaveAttribute(
        'href',
        `${GITHUB_URL}/${project.repository}`
      )

      await expect(
        projectsPage.modalRepositoryLink
      ).toHaveAttribute('target', '_blank')

      await expect(
        projectsPage.modalRepositoryLink
      ).toHaveAttribute('rel', /noopener/)

      // Verify Header Close Button

      await projectsPage.closeProjectDetails()

      await expect(
        projectsPage.modal
      ).toBeHidden()

    })

  }


  // TC_PROJECT_016

  test('TC_PROJECT_016 - Verify All filter resets projects', async ({
    projectsPage,
  }) => {

    await projectsPage.filterProjects('API Testing')

    await expect(
      projectsPage.projectCards
    ).toHaveCount(1)

    await projectsPage.filterProjects('All')

    await expect(
      projectsPage.projectCards
    ).toHaveCount(projects.length)

    await expect(
      projectsPage.allFilter
    ).toHaveAttribute('aria-pressed', 'true')

  })


  // TC_PROJECT_017

  test('TC_PROJECT_017 - Verify Escape key closes project modal', async ({
    page,
    projectsPage,
  }) => {

    const previousOverflow = await page.locator('body').evaluate(
      body => body.style.overflow
    )

    await projectsPage.openProjectDetails(projects[0].title)

    await expect(
      projectsPage.modal
    ).toBeVisible()

    await expect.poll(async () => {

      return page.locator('body').evaluate(
        body => body.style.overflow
      )

    }).toBe('hidden')

    await page.keyboard.press('Escape')

    await expect(
      projectsPage.modal
    ).toBeHidden()

    // Verify Page Scrolling Is Restored

    await expect.poll(async () => {

      return page.locator('body').evaluate(
        body => body.style.overflow
      )

    }).toBe(previousOverflow)

  })


  // TC_PROJECT_018

  test('TC_PROJECT_018 - Verify modal footer close button', async ({
    projectsPage,
  }) => {

    await projectsPage.openProjectDetails(projects[1].title)

    await expect(
      projectsPage.modal
    ).toBeVisible()

    await projectsPage.closeUsingFooter()

    await expect(
      projectsPage.modal
    ).toBeHidden()

  })


  // TC_PROJECT_019

  test('TC_PROJECT_019 - Verify responsive and scrollable modal layout', async ({
    projectsPage,
  }) => {

    await projectsPage.openProjectDetails(projects[0].title)

    await expect(
      projectsPage.modal
    ).toBeVisible()

    // Validate Modal Boundaries

    const dimensions = await projectsPage.modal.evaluate(dialog => {

      const rect = dialog.getBoundingClientRect()

      return {

        left: rect.left,

        top: rect.top,

        right: rect.right,

        bottom: rect.bottom,

        viewportWidth: window.innerWidth,

        viewportHeight: window.innerHeight,

        scrollHeight: dialog.scrollHeight,

        clientHeight: dialog.clientHeight,

      }

    })

    expect(dimensions.left).toBeGreaterThanOrEqual(-1)

    expect(dimensions.top).toBeGreaterThanOrEqual(-1)

    expect(dimensions.right).toBeLessThanOrEqual(
      dimensions.viewportWidth + 1
    )

    expect(dimensions.bottom).toBeLessThanOrEqual(
      dimensions.viewportHeight + 1
    )

    // Verify Internal Scrolling

    expect(dimensions.scrollHeight).toBeGreaterThan(
      dimensions.clientHeight
    )

    await projectsPage.modal.evaluate(dialog => {

      dialog.scrollTop = dialog.scrollHeight

    })

    await expect.poll(async () => {

      return projectsPage.modal.evaluate(
        dialog => dialog.scrollTop
      )

    }).toBeGreaterThan(0)

    await expect(
      projectsPage.modalRepositoryLink
    ).toBeInViewport()

    await projectsPage.closeUsingFooter()

    await expect(
      projectsPage.modal
    ).toBeHidden()

  })

})