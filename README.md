# Personal Portfolio & End-to-End Test Automation Framework

A professional, responsive portfolio website showcasing my experience,
technical skills, certifications, education, and engineering projects,
supported by a comprehensive end-to-end test automation framework.

## Live Portfolio

https://aadikesavabommi.vercel.app/

## About the Developer

**Aadi Kesava Reddy Bommi**

Software Engineer with professional experience at Cisco Systems and
AiVariant, specializing in software testing, Python automation,
network engineering, and data science.

- Software Test & Automation
- Software Development Engineering in Test (SDET)
- Network Engineering & Automation
- Python Development
- Data Science & Analytics

## Project Highlights

| Metric | Achievement |
|---|---:|
| Portfolio projects | 8 |
| Unique automated test cases | 84 |
| Desktop and mobile browser configurations | 5 |
| Latest successful local test executions | 417 |
| Latest local test failures | 0 |
| Local pass rate excluding skipped tests | 100% |
| Initial GitHub Actions test executions passed | 332 |

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based application development |
| JavaScript | Application logic |
| Vite | Development server and production build |
| Tailwind CSS | Responsive UI styling |
| Lucide React | UI icon library |
| Formspree | Contact form processing |
| Vercel | Production hosting and analytics |

### Test Automation

| Technology | Purpose |
|---|---|
| Playwright | End-to-end browser automation |
| JavaScript | Automated test development |
| Node.js | JavaScript runtime and test execution |
| Axe-core | Automated accessibility testing |
| Page Object Model | Reusable UI locators and interactions |
| Custom Fixtures | Shared test setup and network protection |
| API Mocking | Controlled API response and network failure testing |
| GitHub Actions | Continuous integration |
| Playwright HTML Reporter | Test reporting and failure analysis |

## Portfolio Features

- Responsive desktop and mobile layouts
- Animated profile picture and technical ecosystem
- Professional experience timeline
- Technical skills showcase
- Eight engineering projects
- Interactive project filtering
- Project details modals
- Technical architecture and achievement metrics
- Downloadable professional resume
- Certificate viewing and credential verification
- Rule-based portfolio chatbot
- Direct contact messaging through Formspree
- Vercel Web Analytics
- Search engine optimization
- Google Search Console integration
- Integrated end-to-end automation framework
- GitHub Actions results link for the portfolio automation project

## Featured Engineering Projects

| Project | Category |
|---|---|
| AI-Powered Test Automation Platform | AI & Automation |
| REST API Test Automation Framework | API Testing |
| Python Test Automation Framework | Software Testing |
| Playwright UI Test Automation | UI Testing |
| Network Test Automation Framework | Network Automation |
| Database & ETL Test Automation | Data Testing |
| Customer Review Sentiment Analysis | AI & Machine Learning |
| Portfolio End-to-End Test Automation Framework | End-to-End Testing |

## Automation Framework

The portfolio includes a maintainable Playwright automation framework
designed to validate application functionality across multiple browser
engines and responsive device configurations.

The framework follows the Page Object Model design pattern and uses
custom fixtures, parameterized testing, API mocking, positive and
negative testing, accessibility scans, and automated reporting.

The automation framework is also showcased as a dedicated project
within the portfolio, including technical architecture, implementation
details, verified initial CI metrics, and a GitHub Actions link.

## Framework Architecture

```text
personal-portfolio/
|
|-- .github/
|   `-- workflows/
|       `-- portfolio-tests.yml
|
|-- public/
|-- src/
|   `-- components/
|
|-- tests/
|   |-- fixtures/
|   |   `-- testFixtures.js
|   |
|   |-- pages/
|   |   |-- PortfolioPage.js
|   |   |-- NavbarPage.js
|   |   |-- ChatbotPage.js
|   |   `-- ProjectsPage.js
|   |
|   |-- smoke.spec.js
|   |-- navigation.spec.js
|   |-- chatbot.spec.js
|   |-- chatbot-conversation.spec.js
|   |-- contact.spec.js
|   |-- projects.spec.js
|   |-- responsive.spec.js
|   `-- accessibility.spec.js
|
|-- playwright.config.js
|-- package.json
|-- package-lock.json
|-- .gitignore
`-- README.md
```

### Test Execution Architecture

```mermaid
flowchart TD
    A[Local Execution or GitHub Actions] --> B[Vite Production Build and Preview]
    B --> C[Playwright Test Suites]
    C --> D[Custom Fixtures]
    D --> E[Page Object Models]
    E --> F[Playwright Browser Automation]
    F --> G[Portfolio Application]
    F --> H[Mocked Formspree Responses]
    F --> I[Axe Accessibility Scans]
    G --> J[Test Assertions]
    H --> J
    I --> J
    J --> K[HTML Reports and Failure Artifacts]
```

## Automated Test Coverage

The latest local regression suite contains 84 unique test cases
distributed across eight test suites.

| Test Suite | Unique Test Cases | Passed Executions |
|---|---:|---:|
| Smoke Testing | 5 | 25 |
| Navigation Testing | 12 | 57 |
| Chatbot Testing | 12 | 60 |
| Contact Form and API Integration | 9 | 45 |
| Project Cards and Modals | 21 | 105 |
| Responsive Layout Testing | 5 | 25 |
| Accessibility Testing | 5 | 25 |
| Chatbot Conversation Testing | 15 | 75 |
| **Total** | **84** | **417** |

## Verified Regression Results

The initial automation suite and the expanded local regression suite
were successfully executed on December 25, 2026.

### Latest Local Regression Results

| Metric | Result |
|---|---:|
| Unique test cases | 84 |
| Browser configurations | 5 |
| Scheduled test executions | 420 |
| Passed executions | 417 |
| Failed executions | 0 |
| Intentionally skipped executions | 3 |
| Pass rate excluding skipped tests | 100% |
| Local execution duration | 7.9 minutes |
| Operating system | Windows |

The three skipped executions correspond to the mobile-only navigation
test running under desktop browser configurations.

### Initial GitHub Actions Regression Results

The initial GitHub Actions workflow completed successfully for commit
`55421b1`.

| Metric | Result |
|---|---:|
| Unique test cases | 67 |
| Scheduled test executions | 335 |
| Passed executions | 332 |
| Failed executions | 0 |
| Intentionally skipped executions | 3 |
| Pass rate excluding skipped tests | 100% |
| Test execution duration | 13.5 minutes |
| Total workflow duration | 14 minutes 33 seconds |
| Runner operating system | Ubuntu Linux |
| HTML report upload | Successful |
| Workflow status | Success |

View the automation workflow and execution history:

https://github.com/aadikesavabommi/personal-portfolio/actions

The original CI results are retained as a verified baseline.
The expanded 84-test suite has passed locally and its updated
CI results will be available through subsequent workflow executions.

## Cross-Browser Testing

Latest local regression results:

| Configuration | Scheduled | Passed | Skipped |
|---|---:|---:|---:|
| Desktop Chromium | 84 | 83 | 1 |
| Desktop Firefox | 84 | 83 | 1 |
| Desktop WebKit | 84 | 83 | 1 |
| Mobile Chrome | 84 | 84 | 0 |
| Mobile Safari | 84 | 84 | 0 |
| **Total** | **420** | **417** | **3** |

Mobile testing uses Playwright device emulation rather than
physical devices.

## Functional Testing Coverage

- Portfolio page loading and professional introduction
- Navigation across all major sections
- GitHub link configuration validation
- Resume download and PDF file signature validation
- Mobile hamburger menu functionality
- Chatbot responses and suggested questions
- Unknown question handling
- Empty input and whitespace validation
- Chatbot conversation retention
- All eight project cards
- Eight project category filters
- Project details modal interactions
- Project architecture and displayed metrics
- GitHub Actions workflow link validation
- Responsive viewport and scrolling validation
- Keyboard navigation and focus restoration

### Portfolio Automation Project Validation

The project test suite was expanded from 19 to 21 unique test cases
to validate the portfolio automation framework project.

| Test Case | Description |
|---|---|
| TC_PROJECT_001 | Verify all eight project cards and the GitHub Actions link |
| TC_PROJECT_020 | Verify the End-to-End Testing category filter |
| TC_PROJECT_021 | Verify the portfolio automation framework details modal |

All original project test cases and their identifiers were retained.

The updated project suite passed all 21 tests on Chromium before
the complete regression suite was executed successfully.

## API Integration Testing

The contact form test suite uses mocked Formspree responses to validate
UI behavior without sending real messages or consuming submission limits.

Covered scenarios include:

- Successful HTTP 200 submission
- Request payload validation
- HTTP 400 Bad Request
- HTTP 429 Too Many Requests
- HTTP 500 Internal Server Error
- Simulated network failure
- Required field validation
- Invalid email validation
- Whitespace input validation
- Loading state and submission protection
- Form reset on successful submission
- Error handling and retry availability

Live email delivery was separately verified manually during chatbot
integration.

## Accessibility Testing

Axe-core is integrated with Playwright to scan selected WCAG 2.0 and
WCAG 2.1 Level A and AA rules.

Accessibility checks include:

- Full portfolio page
- Open chatbot assistant
- Chatbot contact form
- Project details modal
- Keyboard interaction and focus restoration

During automated testing, four certification links were identified
with accessible-name mismatches. The underlying accessibility labels
were corrected, and subsequent automated retests passed.

Automated scans do not establish complete WCAG compliance. Manual
accessibility testing remains necessary.

## Defect Investigation and Resolution

| Issue | Resolution |
|---|---|
| Profile image boundary test failure | Corrected the test to validate the visible circular image container instead of the intentionally cropped image |
| Certification accessible-name mismatch | Updated accessible names to include the visible link labels |
| Intermittent mobile WebKit navigation timeout | Improved navigation synchronization and verified the change through repeated test executions |
| Expanded portfolio project coverage | Updated the project test data and added two new test cases to validate the eighth project while preserving existing test IDs |

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/aadikesavabommi/personal-portfolio.git
cd personal-portfolio
```

### Install Dependencies

```bash
npm ci
```

### Install Playwright Browsers

```bash
npx playwright install
```

### Start the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:5173/
```

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

Windows PowerShell users can use `npm.cmd` and `npx.cmd` instead of
`npm` and `npx` if script execution restrictions are encountered.

## Executing Automated Tests

| Command | Description |
|---|---|
| `npm test` | Execute the complete regression suite |
| `npm run test:smoke` | Execute smoke tests |
| `npm run test:chromium` | Execute tests on Chromium |
| `npm run test:headed` | Execute tests with visible browsers |
| `npm run test:ui` | Open interactive Playwright UI |
| `npm run test:accessibility` | Execute accessibility tests |
| `npm run test:report` | Open the latest HTML report |

### Execute an Individual Test Suite

```bash
npx playwright test tests/chatbot.spec.js
npx playwright test tests/chatbot-conversation.spec.js
```

### Execute Project Tests

```bash
npx playwright test tests/projects.spec.js
```

### Execute a Specific Browser Configuration

```bash
npx playwright test --project=mobile-safari
```

### Execute a Particular Test Case

```bash
npx playwright test --grep "TC_NAV_003"
```

### Execute the New Portfolio Project Test

```bash
npx playwright test --grep "TC_PROJECT_021"
```

### Repeat a Test to Verify Stability

```bash
npx playwright test --grep "TC_NAV_003" --project=mobile-safari --repeat-each=5
```

Playwright automatically builds the portfolio and starts a local
production preview server on port 4173 before executing the tests.

## Continuous Integration

A GitHub Actions workflow is configured to execute the automation
framework on:

- Pushes to the main branch
- Pull requests targeting the main branch
- Manual workflow execution

### CI Workflow

1. Checkout repository source code.
2. Configure Node.js.
3. Install locked dependencies using npm ci.
4. Install Playwright browsers and system dependencies.
5. Execute the complete regression suite.
6. Upload the Playwright HTML report.
7. Preserve failure screenshots, videos, and traces when applicable.

### Workflow Location

```text
.github/workflows/portfolio-tests.yml
```

### Verified CI Execution

The initial GitHub Actions workflow successfully executed the regression
suite on an Ubuntu runner, resulting in 332 passed executions,
zero failures, and three intentionally skipped executions.

The Playwright HTML report was uploaded as a workflow artifact.

Subsequent workflow runs execute the test suite available in the
corresponding repository revision.

### Workflow Dashboard

https://github.com/aadikesavabommi/personal-portfolio/actions

Vercel manages website deployment independently of the testing workflow.
The CI workflow is not currently configured as a deployment approval gate.

## Test Reporting

The framework provides:

- Terminal execution results
- Interactive HTML reports
- Browser-specific test results
- Test failure screenshots
- Failure videos
- Playwright execution traces
- Axe accessibility scan attachments
- GitHub Actions report artifacts

To view the latest local report:

```bash
npm run test:report
```

Generated test reports and failure artifacts are excluded from Git
version control.

CI reports can be downloaded from the corresponding GitHub Actions
workflow run under the Artifacts section.

## Engineering Practices

- Page Object Model architecture
- Reusable custom fixtures
- Parameterized and data-driven testing
- Cross-browser validation
- Mobile viewport emulation
- Positive and negative testing
- Mocked API response validation
- Explicit test synchronization
- Accessibility testing
- Continuous integration
- Root cause analysis and regression verification
- Maintainable test identifiers
- Version-controlled regression baselines

## Author

**Aadi Kesava Reddy Bommi**

Software Engineer | Test & Automation

- Portfolio: https://aadikesavabommi.vercel.app/
- GitHub: https://github.com/aadikesavabommi
- LinkedIn: https://www.linkedin.com/in/aadi-kesava-reddy-bommi/
- Email: aadikesavabommi@gmail.com
