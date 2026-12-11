# Government Office Citizen Portal

A demonstration multilingual citizen-services portal built with React, Redux Toolkit, Tailwind CSS, React Router and i18next. It supports English, Marathi and Hindi.

## Features
- Three main pages: Dashboard, Application Form and Application Status.
- Language selector; language preference is saved in localStorage.
- Redux Toolkit stores the selected language and submitted demo applications.
- i18next translation JSON files for English, Marathi and Hindi.
- Responsive Tailwind CSS layout.
- Demo applications are saved in the browser's localStorage.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Setup
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
- `src/pages/` – Dashboard, ApplicationForm and ApplicationStatus.
- `src/components/` – Header, Footer, Layout and LanguageSwitcher.
- `src/app/store.js` – Redux store.
- `src/features/` – Redux slices.
- `src/locales/` – translation dictionaries.
- `src/i18n.js` – i18next configuration.

## Important demo limitations
This is a frontend-only learning project. It does not connect to a government database, verify identity, upload documents, or submit legally valid applications. Application records are stored only in the current browser's localStorage and can be edited by the user. Before real deployment, add a secure backend, database, authentication, server-side validation, audit logging, privacy/security controls, document handling, and official service integrations. Do not publish it as an official government portal or use real citizen personal data in this demo.
