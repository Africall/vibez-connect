# Resolving the 404 Error: Vite and Serverless Functions

This document explains the cause of the persistent `404 Not Found` error and provides a solution to correctly set up your API routes in a Vite project.

## The Root Cause: Vite vs. Next.js

The core of the issue is a mismatch between the code you've written and the capabilities of the Vite development server.

-   Your API route files in `src/lib/api/` are written using syntax for **Next.js API Routes** (e.g., `import { NextRequest, NextResponse } from "next/server"`).
-   However, your project is set up using **Vite**, which is a frontend build tool. By default, Vite's development server only serves static files (like HTML, CSS, and JavaScript) and does not know how to execute server-side code like your API routes.

This is why you are getting a `404 Not Found` error: the Vite server doesn't recognize the `/api/mpesa/stk` path as a valid endpoint.

## The Solution: Using a Vite Plugin

To fix this, we can add a Vite plugin that enables serverless functions, similar to the functionality you get with Next.js or Vercel. A popular and easy-to-use plugin for this is `vite-plugin-vercel`.

Here are the steps to install and configure it:

### 1. Install the Plugin

Open your terminal and run the following command to install the necessary packages:

```bash
npm install -D vite-plugin-vercel @vercel/node
```

### 2. Update Your Vite Configuration

Modify your `vite.config.ts` file to include the `vercel` plugin:

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vercel from 'vite-plugin-vercel'

export default defineConfig({
  plugins: [react(), vercel()],
})
```

### 3. Move Your API Routes

The `vite-plugin-vercel` plugin expects your API routes to be in a specific directory. Create a new directory named `api` in the root of your project (at the same level as `src` and `public`), and move your `mpesa` directory into it.

The new structure should be:

```
/
├── api/
│   └── mpesa/
│       ├── callback/
│       │   └── route.ts
│       └── stk/
│           └── route.ts
├── src/
│   └── ...
└── vite.config.ts
```

**Important**: You will need to update the import path for `initiateStkPush` in `api/mpesa/stk/route.ts` to reflect its new location relative to the `lib` directory.

### 4. Run Your Development Server

Now, when you run `npm run dev`, the `vite-plugin-vercel` will automatically detect the files in the `api` directory and make them available as serverless functions. Your `fetch` call to `/api/mpesa/stk` should now work correctly.

This setup allows you to develop your frontend and backend logic within the same Vite project, resolving the `404` error and enabling your M-Pesa simulation to function as intended.
