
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
| Axe-core | Automated accessibility testing |
| Page Object Model | Reusable UI locators and interactions |
| Custom Fixtures | Shared test setup and network protection |
| GitHub Actions | Continuous integration |
| Playwright HTML Reporter | Test reporting and failure analysis |

## Portfolio Features

- Responsive desktop and mobile layouts
- Animated profile picture and technical ecosystem
- Professional experience timeline
- Technical skills showcase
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

## Automation Framework

The portfolio includes a maintainable Playwright automation framework
designed to validate application functionality across multiple browser
engines and responsive device configurations.

The framework follows the Page Object Model design pattern and uses
custom fixtures, parameterized testing, API mocking, positive and
negative testing, accessibility scans, and automated reporting.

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
    A[Test Suites] --> B[Custom Fixtures]
    B --> C[Page Object Models]
    C --> D[Playwright Browser Automation]
    D --> E[Portfolio Application]
    D --> F[Mocked Formspree Responses]
    D --> G[Axe Accessibility Scans]
    E --> H[Test Assertions]
    F --> H
    G --> H
    H --> I[HTML Reports and Failure Artifacts]
```

## Automated Test Coverage

| Test Suite | Unique Test Cases | Passed Executions |
|---|---:|---:|
| Smoke Testing | 5 | 25 |
| Navigation Testing | 12 | 57 |
| Chatbot Testing | 12 | 60 |
| Contact Form and API Integration | 9 | 45 |
| Project Cards and Modals | 19 | 95 |
| Responsive Layout Testing | 5 | 25 |
| Accessibility Testing | 5 | 25 |
| **Total** | **67** | **332** |

## Verified Regression Results

Local regression execution completed successfully on December 25, 2026.

| Metric | Result |
|---|---:|
| Unique test cases | 67 |
| Browser configurations | 5 |
| Scheduled test executions | 335 |
| Passed executions | 332 |
| Failed executions | 0 |
| Intentionally skipped executions | 3 |
| Pass rate excluding skipped tests | 100% |
| Local execution duration | 6.2 minutes |

The three skipped executions correspond to the mobile-only navigation
test running under desktop browser configurations.

## Cross-Browser Testing

| Configuration | Scheduled | Passed | Skipped |
|---|---:|---:|---:|
| Desktop Chromium | 67 | 66 | 1 |
| Desktop Firefox | 67 | 66 | 1 |
| Desktop WebKit | 67 | 66 | 1 |
| Mobile Chrome | 67 | 67 | 0 |
| Mobile Safari | 67 | 67 | 0 |
| **Total** | **335** | **332** | **3** |

Mobile testing uses Playwright device emulation rather than physical devices.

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
- Project filtering and modal interactions
- Project architecture and displayed metrics
- Responsive viewport and scrolling validation
- Keyboard navigation and focus restoration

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
```

### Execute a Specific Browser Configuration

```bash
npx playwright test --project=mobile-safari
```

### Execute a Particular Test Case

```bash
npx playwright test --grep "TC_NAV_003"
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

Workflow location:

```text
.github/workflows/portfolio-tests.yml
```

Local regression results have been verified. The initial GitHub Actions
execution must be validated after the workflow is pushed.

Vercel manages website deployment independently of the testing workflow.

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

To view the latest report:

```bash
npm run test:report
```

Generated test reports and failure artifacts are excluded from Git version
control.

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

## Author

**Aadi Kesava Reddy Bommi**

Software Engineer | Test & Automation

- Portfolio: https://aadikesavabommi.vercel.app/
- GitHub: https://github.com/aadikesavabommi
- LinkedIn: https://www.linkedin.com/in/aadi-kesava-reddy-bommi/
- Email: aadikesavabommi@gmail.com
