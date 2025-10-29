# 🧩 Blackfence Frontend Shell

## Overview
The **Blackfence Shell** serves as the central orchestrator and routing layer for the entire Blackfence microfrontend ecosystem.  
It dynamically integrates multiple microfrontends like Breachfence, Vendorfence, Netfence, Brandfence, Botfence, and Perimeterfence using **Module Federation** or **Single SPA**, ensuring independent deployment and a unified user experience.

---

## 🚀 Features
- Acts as the **root container** for all microfrontends.
- Handles **global routing**, **authentication**, and **layout**.
- Manages **theme**, **user state**, and **cross-microfrontend communication**.
- Supports **independent hot reload** for local development.
- Integrates **Blackfence Core** for shared UI components and styling consistency.

---

## 🧠 Architecture Overview
```
+---------------------------+
|      Blackfence Shell     |
| - Global Routing          |
| - Auth Handling           |
| - Layout Wrapper          |
| - State (User, Theme)     |
+-------------+-------------+
              |
              v
+---------------------------+
|     Blackfence Core       |
|  (Reusable UI Library)    |
+-------------+-------------+
              |
              v
+---------------------------+
|   Microfrontends          |
|  Breachfence, Vendorfence |
|  Netfence, Brandfence     |
|  Botfence, Perimeterfence |
+---------------------------+
```

---

## ⚙️ Tech Stack
| Layer       | Technology                     | Purpose                      |
|-------------|--------------------------------|------------------------------|
| Framework   | React 18                       | Component-based UI           |
| Bundler     | Vite                           | Fast build and dev server    |
| Routing     | React Router DOM               | Navigation and nested routes |
| Integration | Module Federation / Single SPA | Microfrontend orchestration  |
| State       | Context API / Redux (optional) | Shared global state          |
| Styling     | OpenSource CSS                 | Unified responsive theme     |

---

## 🧩 Folder Structure
```
blackfence-shell/
├── src/
│   ├── routes/
│   │   ├── index.tsx
│   │   ├── ProtectedRoute.tsx
│   ├── components/
│   │   ├── Layout/
│   │   ├── Navbar/
│   │   └── Sidebar/
│   ├── context/
│   │   └── GlobalContext.tsx
│   ├── federation/
│   │   └── remotes.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── theme/
│       └── global.css
├── vite.config.ts
├── package.json
└── README.md
```

---

## 🧩 Microfrontend Registration
Microfrontends are dynamically loaded through **Module Federation** or **Single SPA**.

Example (`federation/remotes.js`):
```js
export const remotes = {
  breachfence: "breachfence@http://localhost:3001/remoteEntry.js",
  vendorfence: "vendorfence@http://localhost:3002/remoteEntry.js",
  netfence: "netfence@http://localhost:3003/remoteEntry.js",
};
```

---

## 🧑‍💻 Local Development
```bash
# Install dependencies
pnpm install

# Start shell
pnpm run dev

# Access
http://localhost:3000
```

Each microfrontend should be started on its own port for integration testing.

---

## 🧪 Testing & CI/CD
- **Unit Tests:** Jest + React Testing Library
- **Integration Tests:** Cypress (cross-microfrontend validation)
- **CI/CD:** Independent pipelines for shell and each microfrontend
- **Smoke Tests:** Run post-deployment to ensure module loading integrity

---

## 🔒 Security
- Centralized token-based authentication interceptor
- Route-level guards for private modules
- CSP headers and sandboxed iframe isolation (optional for external modules)

---

## 📦 Deployment
The shell can be deployed independently to a CDN or edge server.  
Each microfrontend can be deployed separately and dynamically loaded at runtime.

---