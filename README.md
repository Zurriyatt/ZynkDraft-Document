# ZynkDraft

ZynkDraft is a frontend prototype for the Ajaia full-stack challenge. It runs on React, TypeScript, and Vite.

```sh
pnpm install
pnpm dev
```

Create, rename, search, and switch documents in the sidebar. Use the toolbar for text styles, lists, and alignment. **Import file** accepts plain-text `.txt` files up to 1 MB and opens each file as a new editable draft.

To test sharing, open a document you own, select **Share**, and add a teammate as an editor. Switch to that teammate from the sidebar profile menu to see it under **Shared with me**. The owner can also revoke access.

Changes only live in React state and reset on refresh. Demo accounts are not authentication. To connect a backend, replace the seeded draft state and the create/update/access actions in `src/App.tsx` with your API calls. Enforce access server-side and sanitize any stored HTML before rendering it.

```sh
pnpm exec tsc --noEmit && pnpm build
```
