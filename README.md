# Lumière - Premium E-commerce Catalog 🛍️

A complete production-ready Web Development Capstone Project built from scratch using HTML5, CSS3, and Vanilla JavaScript. This application demonstrates professional front-end architecture, modular code organization, performance optimization, and deployment readiness.

## Features ✨
- **Client-Side Routing**: Seamless SPA navigation using the History API (no full page reloads).
- **State Management**: Centralized state with `localStorage` persistence for the shopping cart.
- **Modular Architecture**: Separate components, pages, routing, and services logic.
- **Responsive Design**: Mobile-first approach using CSS Grid, Flexbox, and CSS Variables.
- **Premium UI/UX**: Dark/Light mode support, glassmorphism, toast notifications, and skeleton loaders.
- **E-commerce Capabilities**: Product catalog, category filtering, search, sorting, and cart management.

## Project Structure 📁

```text
/
├── css/
│   ├── main.css          # Base styles, variables, typography
│   ├── components.css    # Reusable UI components (buttons, navbar, modal)
│   └── pages.css         # Page-specific layouts
├── js/
│   ├── app.js            # Main initialization and event delegation
│   ├── router.js         # SPA routing logic via History API
│   ├── state.js          # Global state & LocalStorage
│   ├── services/
│   │   └── api.js        # Mock data fetching
│   ├── pages/            # View rendering logic (home, products, detail, etc.)
│   ├── components/       # Reusable DOM components (navbar, cart, cards)
│   └── utils/
│       └── helpers.js    # Utility functions (formatting, toasts)
├── data/
│   └── products.json     # Mock database
├── index.html            # Main entry point / App shell
└── vercel.json           # Vercel deployment config
```

## Getting Started 🚀

1. **Clone the repository** (if applicable) or download the files.
2. **Run a local server:**
   Since this application uses ES6 Modules and the Fetch API, it must be run over HTTP (not the `file://` protocol).
   - *Option A:* Use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
   - *Option B:* Use Python's built-in server:
     ```bash
     python -m http.server 8000
     ```
3. **Open your browser:** Navigate to `http://localhost:8000`.

## Deployment 🌐

This project is configured for easy deployment to platforms like **Vercel** or **Netlify**.

- **Vercel:** A `vercel.json` file is included in the root directory to handle SPA routing rewrites. Simply import the repository into Vercel, and client-side routing will work out of the box.
- **Netlify:** Create a `_redirects` file in the root directory with the following content to handle SPA routing:
  ```
  /* /index.html 200
  ```

## Best Practices Implemented 🏆
- **Semantic HTML**: Ensures maximum accessibility and SEO compatibility.
- **Modular CSS**: Separates concerns using CSS variables and avoids specificity conflicts.
- **Vanilla Performance**: Pure JavaScript minimizes bundle overhead and utilizes efficient event delegation.
- **Resilience**: Includes loading skeletons, toast notifications, and graceful 404/Error fallbacks.
