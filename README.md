# autored.ai — Landing Page

Static, zero-build landing page for **autored.ai** (*Automated Red Teaming for Modern Cloud*), showcasing its open-source repositories (`worker-runtime` and `pai-skills`), styled with a minimalist, developer-first aesthetic inspired by `aidone.io`.

## Pages

- `index.html` — Unified showcase homepage (`Open Source Initiative`, Hero, Projects overview, System Architecture, Engineering Philosophy, Join the Community).
- `projects/worker-runtime.html` — Dedicated project page for [`flashoop/worker-runtime`](https://github.com/flashoop/worker-runtime) with AWS quick-start example and `WorkerProtocol v1` endpoints.
- `projects/pai-skills.html` — Dedicated project page for [`flashoop/pai-skills`](https://github.com/flashoop/pai-skills) with community skills catalog, example `SKILL.md`, and loader snippet.
- `trial-guide.html` — End-to-end self-serve trial walkthrough (request trial, invite email & code, DNS TXT verification, staging host & RoE signing, real `staging.autored.ai` results, and Markdown report checkout).
- `contribute.html` — Contributor application entry with Tally Forms embed support and direct maintainer contact (`flashoop@gmail.com`).

## Configure Tally Forms

Edit `assets/config.js` and set your Tally Form ID from [tally.so](https://tally.so):

```js
window.SITE_CONFIG = {
  organization: "autored.ai",
  contactEmail: "flashoop@gmail.com",
  tallyFormId: "YOUR_TALLY_ID", // automatically renders the live Tally iframe on contribute.html
  tallyFormUrl: "https://tally.so/r/YOUR_TALLY_ID",
  ...
};
```

When `tallyFormId` is empty, `contribute.html` automatically shows a clean fallback form that composes a pre-filled email to `flashoop@gmail.com`.

## Local Preview

```bash
python3 -m http.server 8080
# Open http://127.0.0.1:8080
```

## Deploy

Deploy directly as static files to **GitHub Pages**, **Cloudflare Pages**, **Vercel**, or **Netlify**—no build step required.
