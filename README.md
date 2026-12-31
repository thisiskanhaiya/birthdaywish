# Kanhaiya’s World

A handmade-feeling personal universe built with Vue 3, TypeScript, Vite, Vue Router, Tailwind CSS, and Supabase. Original SVG gardens, six full notebook stories, three original imaginary worlds, an interactive personal map, and room for visitors to introduce themselves and share worlds.

## Run locally

Requires Node **22.18 or newer** and npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite, normally `http://127.0.0.1:5173`. You can read and explore everything without any credentials. Without configuration, both submission forms are visibly unavailable and **do not save or pretend to save anything**. No browser-local fake database is used.

```sh
npm test             # shared form validation and content checks
npm run build        # TypeScript check and production build
npm run preview      # preview dist locally
npm audit            # installed dependency advisories
npx prettier --check .
```

## Connect real persistence

### 1. Create the database and private storage

Create a Supabase project. Run the contents of `supabase/migrations/202612310001_world.sql` once in its SQL Editor. Alternatively, with the Supabase CLI installed and authenticated:

```sh
supabase link --project-ref YOUR_PROJECT_REF
supabase db push
```

This creates:

- `worlds`: new worlds start as `pending`. Public clients can only read `approved` rows. They cannot insert, update, delete, approve, or read pending submissions.
- `introductions`: private notes to Kanhaiya. No anonymous or signed-in client can read or write these rows directly.
- `submission_limits`: server-only, atomic hourly rate accounting.
- `world-illustrations`: a **private** bucket accepting PNG, JPEG, and WebP, up to 2 MB. Public clients can request signed URLs only for artwork belonging to approved worlds. No client upload policy exists.

Do not disable row-level security. Do not make the storage bucket public.

### 2. Configure Cloudflare Turnstile

Create a Turnstile widget in Cloudflare. Register your production hostname and the local hostnames you intend to use (`localhost` and/or `127.0.0.1`). Use its site key in the frontend and its secret key only in Supabase secrets.

For local testing, Cloudflare supplies official test keys. Never ship an always-passing test key to production. The function verifies the returned hostname against the request origin.

### 3. Configure the submission function

Set these secrets in Supabase Dashboard → Edge Functions → Secrets, or with `supabase secrets set`:

| Secret                 | Value                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------------------- |
| `TURNSTILE_SECRET_KEY` | Your Turnstile secret, not the site key                                                                     |
| `ALLOWED_ORIGINS`      | Comma-separated exact origins, e.g. `http://127.0.0.1:5173,https://your-domain.example` (no trailing slash) |
| `RATE_LIMIT_SALT`      | A long, random secret created in your password manager                                                      |

Supabase automatically provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to deployed functions. **Never put the service-role key in a `VITE_` variable, frontend file, screenshot, or Git commit.**

Deploy the function:

```sh
supabase functions deploy submit --no-verify-jwt
```

`verify_jwt = false` is intentional: visitors do not need accounts. Instead, this endpoint validates the exact allowed origin, a server-verified Turnstile token, a honeypot, all field lengths, permitted moods, and illustration type/size/signature. It only writes validated fields and forces new worlds to `pending`. A streaming request-size cap applies even without Content-Length. Rate limiting allows five submissions per client-address fingerprint per UTC clock hour. If a gateway does not provide a client-address header, missing addresses share a conservative fallback limit. Confirm that your gateway supplies and sanitizes `x-real-ip`; do not treat address-based limits as a substitute for Turnstile or an upstream WAF.

### 4. Configure the frontend

Fill `.env.local` (not tracked):

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_OR_PUBLISHABLE_KEY
VITE_TURNSTILE_SITE_KEY=YOUR_PUBLIC_TURNSTILE_SITE_KEY
VITE_SITE_URL=https://your-domain.example
```

The anon/publishable key is designed to be public; database policies protect the data. Restart Vite after environment changes. For a hosted build, set these variables in the hosting provider, then rebuild.

### 5. Verify real persistence before opening the garden

1. Submit a valid introduction. Confirm a row exists in `introductions`, then reload the site. The success screen is only shown after a server-confirmed insert.
2. Submit a world with a small illustration. Confirm `status = pending`, its private storage object exists, and it is absent from public Explore Worlds and direct public links.
3. In a private browser window, use the public client key to confirm pending worlds and introductions cannot be read, rows cannot be inserted or approved directly, and pending illustrations cannot be signed/read.
4. Approve that one world using the workflow below. Reload Explore, open its story, verify its illustration, and share the permalink.
5. Try expired Turnstile, invalid lengths, unsupported images, a disconnected network, and the hourly rate limit. Failed requests must keep the typed form visible with an error, not a success state.

These live database checks require your project credentials and have not been run in an unconfigured checkout. Do not equate passing local validation tests with a verified deployed database.

## Moderate submissions

The Supabase Dashboard is the owner-only moderation interface. There is deliberately no public admin route or client-side “admin password.” Secure the dashboard account with MFA.

1. Open Table Editor → `worlds` and filter `status = pending`.
2. Read the entire world and check the nickname for private information, harmful content, spam, and attribution issues.
3. Open the world’s `illustration_path` in the private storage dashboard. Review the image before approving it. Do not trust MIME/signature checks as content moderation.
4. Change **that one row** to `approved` to publish, or `rejected` to keep it private.

Or use SQL with the actual reviewed UUID:

```sql
update public.worlds
set status = 'approved'
where id = 'REPLACE_WITH_THE_REVIEWED_WORLD_UUID' and status = 'pending';
```

To unpublish, change its status to `rejected`. New reads and new image signing will be denied immediately. Already issued signed image URLs last up to one hour; delete the storage object for urgent image removal. Read introductions privately in Table Editor → `introductions`; they are never published automatically.

For routine housekeeping, review/delete rejected worlds and their storage objects, remove old private introductions when no longer needed (90 days is a reasonable starting policy), and delete rows from `submission_limits` with `window_start < now() - interval '2 days'`. Set an explicit retention schedule appropriate to your deployment. No raw IP address is stored by this application; service providers may maintain their own request logs.

## Deploy

### Vercel

- Import this directory as the project root. If your Git repository contains sibling projects, select **this folder**, not the parent repository.
- Framework: Vite. Build: `npm run build`. Output: `dist`.
- Set the four `VITE_` environment variables above.
- `vercel.json` includes SPA deep-link rewrites and production security headers. If using a custom Supabase domain, update its CSP `connect-src` and `img-src` allowlists.
- Add the final exact origin to the function’s `ALLOWED_ORIGINS` and its hostname to Turnstile. Redeploy/rebuild after configuration changes.

### Netlify or another static host

Build with `npm run build` and publish `dist/`. Netlify uses the supplied `public/_redirects` SPA fallback. Other hosts must serve `index.html` for application paths such as `/blogs/the-art-of-not-rushing` and `/explore/WORLD_ID`. Copy the security headers from `vercel.json` into the host’s header configuration, and keep HTTPS enabled.

The site is a client-rendered SPA. Route titles, descriptions, and canonical URLs update in the browser. Basic social metadata is in `index.html`; crawlers that do not execute JavaScript will see the generic site metadata. Use prerendering/SSR if per-world social previews or indexed visitor stories become a requirement.

## Make it yours

```text
src/
  components/     Reusable cards, original SVG artwork, icons, spam widget
  content/        Blog entries and clearly labelled original example worlds
  lib/            Supabase access and keyboard focus handling
  pages/          Each of the six main pages, stories, world detail/submission, 404
  router.ts       Real routes, scroll behavior, page metadata
  style.css       Paper palette, typography, responsive layouts, reduced motion
supabase/
  migrations/     Tables, RLS policies, private storage, rate-limit function
  functions/      Anonymous submission endpoint and shared validation
tests/            Validation boundaries and editable-content integrity checks
```

- Add/edit a story in `src/content/blogs.ts`. Its individual page, tags, category, search results, related articles, and homepage preview use the same reusable components. No page code needs changing.
- Edit the original worlds in `src/content/worlds.ts`. They are explicitly identified as Kanhaiya’s stories, never fabricated visitor activity.
- Personal map text lives in `src/pages/MyWorld.vue`; about copy in `src/pages/About.vue`. The copy follows the themes of the existing experimental site without inventing jobs, credentials, or personal history. Review the author-voice essays before publishing under your name.
- All illustrations are local SVG components. Fonts use Google Fonts with readable system fallbacks; self-host them if external font requests are undesirable.
- No analytics, tracking cookies, newsletter, or account system is included. “Join” is an honest private introduction, not an unimplemented membership promise.

## Design and interaction notes

The references informed simple navigation and a life-meets-technology perspective, not a cloned layout. Warm cream paper, plum ink, soft lavender accents and roofs, handwritten notes, and original botanical drawings give this site its own identity. The tiny companion is Pip. The surprise button cycles encouraging notes without fabricating any data. Subtle twinkles, entrance transitions, and floating motion respect `prefers-reduced-motion`.

The mobile drawer, surprise dialog, form controls, world-map buttons, and reading links support keyboard use. Focus is contained in overlays, restored on close, and moved to main content on navigation. Page-level search and mood filters include useful empty states. Sharing copies the real current world URL and offers the URL as a fallback when clipboard access is unavailable.
