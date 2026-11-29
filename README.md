# ResumeCraft AI

A full-stack resume studio portfolio demo built with React, Vite, Node.js, Express and MongoDB.

## Features
- Studio 2.0: guided collapsible content sections, section completion progress, real template thumbnails, sticky document preview, and mobile editor/preview switch.
- Live resume editor and preview with five single-column templates: Classic, Modern, Minimal, Executive and Editorial.
- Print / Save as PDF through the browser, with A4 print styles and selectable text.
- Multiple saved resumes per account; JWT authentication, bcrypt password hashing and owner-scoped database queries.
- Local, fact-based summary draft that requires no AI key.
- Optional server-side AI rewriting for summaries, experience and skills. Explicit confirmation before sending selected source text to the provider; no contact fields are sent automatically.
- Job-description keyword overlap with matched and missing terms. This is not an ATS certification or hiring prediction.
- Responsive light/dark interface and fictional sample resume.

## Local setup
Node.js 20+ and MongoDB required.

```sh
npm install
cp .env.example .env
```

Set a unique JWT_SECRET of at least 32 characters. Default database: resumecraft. Default port: 3003. Never commit .env.

```sh
npm run build
npm start
```

Open http://127.0.0.1:3003. Register a fictional demo account, load the sample resume, switch templates, edit and save. Export PDF opens the browser print dialog; choose Save as PDF and disable browser headers/footers for a clean result.

For development run npm start and npm run dev in separate terminals (Vite port 5176).

## Optional AI
The local editor, templates, keyword matching and local summary work without an API key. An authorized developer may configure OPENAI_API_KEY and OPENAI_MODEL in the server-only .env file; provider usage may incur costs. Never expose the key in frontend code or GitHub. Use fictional source text and review every suggestion for accuracy. The external provider path has not been live tested.

## Checks
npm test runs validation, keyword matching and local summary unit tests. GitHub Actions runs those tests, server syntax checking and the frontend build.

## Limitations
AI-assisted portfolio MVP. Not publicly deployed. Browser PDF layout, real database API integration, external AI calls and full end-to-end tests still need verification. No ATS compatibility guarantee. Use fictional data only; production privacy/security review and account recovery are pending.
