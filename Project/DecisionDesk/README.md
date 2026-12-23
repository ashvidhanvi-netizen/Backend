# DecisionDesk — Smart Decision Support Platform

**Compare Smarter. Choose Better.**

DecisionDesk is a strictly **frontend-only** React + Vite 8 decision-support platform featuring local demonstration authentication, a strict location-aware global search system across 70 curated sample records, and a category-adaptive comparison engine.

## Tech Stack

- React 19
- Vite 8
- JavaScript (ES Modules)
- HTML5 & CSS3 (Forest Green theme: `#123B2A`, `#217A57`, `#F8FAF7`, `#FFFFFF`, `#E8F0E9`)
- React Router DOM 7
- Lucide React Icons
- Browser `localStorage` & `sessionStorage`

**Strictly frontend-only:** No Firebase, Node.js, Express, MongoDB, MySQL, backend APIs, or external authentication services are used.

## Key Features

1. **Frontend Demonstration Authentication (`/login`, `/register`, `/forgot-password`)**
   - Original DecisionDesk logo and minimal Forest Green layout.
   - **Registration:** Full name, email, password with live strength indicator & rules checklist, confirm password, show/hide toggles, duplicate-email check, and local storage persistence.
   - **Login:** Validates credentials against locally stored demo accounts, supports **Remember me** (`localStorage` vs `sessionStorage`), show/hide password, and clear error messages.
   - **Forgot Password:** Clean demonstration feedback without claiming an actual reset email was sent.
   - **Route Protection:** Unauthenticated visitors are redirected to `/login`; logout clears the session and returns to `/login`.

2. **Global Search System (`/search` & Dashboard Search)**
   - Search across **70 curated sample records** spanning 6 categories with strict location-aware filtering, dynamic facets, sorting, autocomplete suggestions, and official source links.

3. **Category-Adaptive Comparison Engine (`/compare`)**
   - Automatically switches displayed specification fields by category (Companies, Colleges, Travel Destinations, Electronics, Subscription Plans, Education & Courses).
   - Highlights differences, copies structured summaries, computes priority-based insights, and persists saved comparisons and history per local demo account.

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
