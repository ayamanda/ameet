# Repository Guidelines

## Project Structure & Module Organization
- `app/` contains Next.js App Router routes and layouts, including grouped routes in `app/(auth)` and `app/(root)`, plus API endpoints in `app/api/meetings`.
- `components/` holds reusable UI and meeting features. Use `components/ui/` for base shadcn-style primitives and `components/meeting/` for meeting-room-specific views.
- `actions/` stores server actions, `hooks/` stores custom React hooks, and `lib/` stores shared utilities/auth helpers.
- `providers/` contains context providers, `constants/` contains static values, and `public/` contains icons, images, and sound assets.

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run dev`: start local development server at `http://localhost:3000`.
- `npm run build`: create production build (mirrors CI build step).
- `npm run start`: run the built app locally.
- `npm run lint`: run ESLint with Next.js, Standard, and Tailwind rules.
- After editing code, run `npm run build`; fix any reported errors before opening or updating a PR.

## Coding Style & Naming Conventions
- Language is TypeScript with `strict` mode enabled (`tsconfig.json`).
- Formatting is handled by Prettier (`singleQuote: true`); run lint before opening a PR.
- Use 2-space indentation and keep imports ordered: framework, third-party, then local `@/*` aliases.
- Naming patterns: components use `PascalCase` (example: `MeetingCard.tsx`), hooks use `useX` (example: `useGetCalls.ts`), server actions use `*.actions.ts`, and App Router files use `page.tsx`/`layout.tsx`/`route.ts`.

## Testing Guidelines
- There is currently no automated test script configured in `package.json`.
- Minimum pre-PR checks: `npm run lint` and manual verification of key flows (auth, create/join meeting, dashboard pages, in-call controls).
- If you add automated tests, colocate them as `*.test.ts`/`*.test.tsx` and add a documented `npm` script.

## Commit & Pull Request Guidelines
- Prefer concise, imperative commit messages; Conventional Commit prefixes are encouraged (example: `feat: add mobile chat drawer`).
- Keep each commit focused on one logical change.
- PRs should include a clear summary, linked issue (if applicable), screenshots/videos for UI changes, env/config updates, and local verification steps.

## Security & Configuration Tips
- Store secrets only in `.env` (for example `CLERK_SECRET_KEY`, `STREAM_SECRET_KEY`); never commit credentials.
- Validate required environment variables in server-side code before calling external APIs or generating tokens.
