# Frontend Setup

This project uses **React + TypeScript + Vite + Tailwind CSS + shadcn/ui**.

## Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- Git

Verify installation:

```bash
node -v
npm -v
git --version
```

## 1. Create React + Vite Project

```bash
npm create vite@latest frontend -- --template react-ts

cd frontend

npm install
```

## 2. Install Dependencies

```bash
npm install react-router-dom
npm install axios
npm install @tanstack/react-query
npm install react-hook-form zod
npm install @hookform/resolvers
npm install lucide-react
```

## 3. Install Tailwind CSS

```bash
npm install tailwindcss @tailwindcss/vite
```

Update `vite.config.ts`:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Add the following to `src/index.css`:

```css
@import "tailwindcss";
```

## 4. Initialize shadcn/ui

```bash
npx shadcn@latest init
```

Add UI components as needed:

```bash
npx shadcn@latest add button card input
npx shadcn@latest add dialog dropdown-menu
npx shadcn@latest add form table badge select
```

## 5. Recommended Project Structure

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   └── shared/
│   ├── pages/
│   ├── layouts/
│   ├── hooks/
│   ├── services/
│   ├── context/
│   ├── lib/
│   ├── types/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env
├── .gitignore
├── components.json
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 6. Run Development Server

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

## 7. Production Build

Build the project:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Useful Documentation

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/docs/)
- [Vite](https://vite.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com/docs)
- [React Router](https://reactrouter.com/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Lucide React](https://lucide.dev/guide/packages/lucide-react)

---

**Happy Building!**