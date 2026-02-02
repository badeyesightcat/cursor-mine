# TOC

## Description: AI-powered code editor mocking Cursor

## Tech stack

- Foundation: Nextjs, Typescript
- Database & Realtime sync: Convex
- Authentication & Billing: Clerk
- Powering AI agents and Background Jobs: Inngest
- Editor: Codemirror6
- In Browser Code Execution: Webcontainers
- URL Scraping: FireCrawl
- Error Tracking and AI Monitoring: Sentry
- Pull Request Review Workflow: Coderabbit

## chapter 1. project setup

- Initialize Next.js with Typescript setup
- Install and configure shadcn/ui components
- Add a theme provider
- configure fonts and global css

> :warning: Important
>
> - SHOULD have default export
> - its name should be "page.tsx"

## chapter 2. authentication

- Setup Clerk account and SDK
- Configure authentication provider and middleware
- Create sign-in and sign-up flows
- Build authenticated and unauthenticated views

## chapter 3. database setup

- Setup Convex account and project
- Install Convex SDK and CLI tools
- Create table with CRUD operations
- Configure Convex provider with Clerk authentication

## chapter 4. background jobs

- Set up AI SDK
- Create blocking API route
- Set up Inngest SDK
- Create background job
- Compare: blocking vs non-blocking

## chapter 5. firecrawl AI

- Demonstrate outedated AI code patterns
- Set up Firecrawl web scraping
- Extract URLs from user prompts
- Enhance prompts with live documentation

## chapter 6. error tracking

- Set up Sentry with Next.js wizard
- Catch background job failures with Inngest
- Monitor AI calls and token usage
- Add structured logs for user interactions
- Implement user context for better debugging

## chapter 7. projects

- Build landing page with the branding (UI)
- Build projects creation and get feature (Backend)
- Create projects list layout (UI)
- Add keyboard shortcuts and command palette (UX, UI)
- screenshot for the chapter: <img src="./project_screenshots/07-projects.png" width="500">
