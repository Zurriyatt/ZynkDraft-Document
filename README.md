# ZynkDraft - Collaborative Document Editor

ZynkDraft is a full-stack, lightweight document editor built as a submission for the Ajaia AI-Native Full Stack Product Engineer assessment. 

## 🚀 Live Demo
**Live URL:** [Insert your Vercel URL here]

*Note: The database is connected to a live Supabase instance.*

## ✨ Features
*   **Custom Auth Flow:** Email/Password signup and login using secure HttpOnly JWT cookies.
*   **Rich Text Editing:** Native browser `contentEditable` implementation supporting bold, italic, underline, headings, and lists. 
*   **Persistence:** Documents and their HTML content are automatically saved and synced to Supabase (PostgreSQL) as you type.
*   **Document Management:** Create, rename, and search through your documents.
*   **File Import:** Upload `.txt` files (up to 1MB) to convert them into editable rich-text documents.
*   **Sharing:** Share documents with other users. A Postgres array column (`shared_with`) handles many-to-many relationships, separating "My Documents" from "Shared with me".

## 🛠 Tech Stack
*   **Frontend:** React, Vite, TypeScript, Tailwind CSS
*   **Backend:** Vercel Serverless Functions (Node.js runtime, Web Standard `Request`/`Response` APIs)
*   **Database:** Supabase (PostgreSQL)
*   **Auth:** Custom JWT + `bcryptjs`

## 🏗 Architecture Note

### The Serverless Bridge
To ensure local development perfectly mirrors production, I built a custom Vite plugin (`localVercelApi` in `vite.config.ts`). 
*   When the frontend makes a request to `/api/*`, Vite intercepts it.
*   It wraps the Node request into a standard Web `Request` object and executes the local Vercel serverless function.
*   This allowed me to use standard Web APIs (`Request`/`Response`) locally, and deploy to Vercel without changing a single line of backend code.

### Security
The frontend never touches the database directly. It only communicates with the `/api` routes. 
*   The backend verifies the HttpOnly JWT cookie on every request.
*   The Supabase Service Role key is kept strictly on the backend (serverless functions), preventing any client-side DB exposure.

## 🤖 AI-Native Workflow Note

**Tools Used:** ChatGPT (Claude/GPT-4), Figma Make (for UI generation).

*   **Where AI accelerated work:** I used a Figma-to-code tool to generate the initial high-fidelity UI components. This allowed me to dedicate 80% of my cognitive bandwidth to the backend architecture, JWT auth, and Supabase schema.
*   **What was rejected:** I rejected AI suggestions to use heavy editor libraries (like Quill or TipTap) in favor of native `contentEditable` to keep the bundle size small and reduce dependency overhead within the timebox.
*   **Verification:** I used AI to scaffold the Vite-to-Vercel serverless bridge. I verified its correctness by testing the API routes locally via Postman and ensuring cookie passing worked identically in local dev and Vercel production.

## 📦 Scope Cuts & Tradeoffs
Given the 4-hour timebox, I deliberately prioritized depth over breadth:
*   **No Real-time WebSockets:** While Google Docs uses OT/CRDTs for real-time collaboration, implementing this would have required a custom WebSocket server, complicating the Vercel deployment. I chose to focus on robust persistence and sharing instead.
*   **No Public Share Links:** I opted for user-to-user sharing rather than public links to prioritize secure permission handling.
*   **File Uploads:** Restricted to `.txt` to avoid the complexity of parsing `.docx` binary formats in the browser within the time limit.

## 💻 Local Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd zdoc