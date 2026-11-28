# Formiz Astro Starter

**A fast Astro website with a contact form that actually works — and turns every message into a lead you can track.**

No backend, no serverless functions, no SMTP setup. The form posts to [Formiz](https://formiz.app); you get an email (plus Telegram, Slack or Discord alerts on Pro), and every inquiry is stored in a lead inbox. On Pro you move leads through **New → Contacted → Proposal → Won / Lost** with notes and assignees.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Floc0w%2Fformiz-astro-starter&env=PUBLIC_FORMIZ_ACCESS_KEY&envDescription=Your%20Formiz%20access%20key%20(starts%20with%20fmz_)&envLink=https%3A%2F%2Fformiz.app&project-name=my-astro-site)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/loc0w/formiz-astro-starter)

![Homepage](docs/hero.png)

## What's inside

- **Astro, zero client framework.** Static HTML, one small script for the form. Great Lighthouse scores out of the box.
- **A contact form that converts.** Name, email, project type, budget range and message: enough to reply with something useful.
- **Works without JavaScript.** Normal POST + redirect to `/thanks`. With JavaScript: in-page submit, loading state, inline success and error messages.
- **Lead tracking built in.** UTM tags (`utm_source`, `utm_medium`, `utm_campaign`) are captured and kept for the session, so you know which campaign brought each lead.
- **Spam protection without CAPTCHA.** Honeypot field plus Formiz rate limits and allowed domains.
- **Accessible.** Real labels, focus management after submit, `aria-live` status messages, reduced-motion support.
- **One config file.** Business name, services, budgets, testimonials and FAQ live in `src/site.config.ts`.
- **Pages:** home (hero, services, testimonials, contact, FAQ), thank-you page and 404.

![Contact form](docs/contact-form.png)

## Quick start

```bash
npx degit loc0w/formiz-astro-starter my-site
cd my-site
npm install
cp .env.example .env
npm run dev
```

Then:

1. Create a free account at [formiz.app](https://formiz.app) and copy your access key (`fmz_…`).
2. Put it in `.env`:
   ```
   PUBLIC_FORMIZ_ACCESS_KEY=fmz_your_key_here
   ```
3. Edit `src/site.config.ts` with your business details.
4. Set `site` in `astro.config.mjs` to your production URL.
5. Deploy. On Vercel, Netlify or Cloudflare Pages, add `PUBLIC_FORMIZ_ACCESS_KEY` as an environment variable.

Submit the form once on your live site — the message arrives in your inbox and in the Formiz dashboard.

> **Is it safe to put the key in the browser?** Yes. Formiz access keys are designed to be public, like a Stripe publishable key. Lock the key to your domain in the Formiz dashboard (allowed domains) so it only works from your site.

## Customise

| What | Where |
|---|---|
| Name, tagline, email, phone, response time | `src/site.config.ts` → `site` |
| Services, testimonials, FAQ | `src/site.config.ts` |
| "What do you need?" options and budget ranges | `src/site.config.ts` → `projectTypes`, `budgets` |
| Notification email subject | `src/site.config.ts` → `formiz.subject` |
| Colors, radius, font | CSS variables at the top of `src/styles/global.css` |
| Form fields | `src/components/ContactForm.astro` — any input with a `name` is sent and shown in the lead |

Add a field by adding an input with a `name`:

```html
<div class="field">
  <label for="cf-company">Company</label>
  <input id="cf-company" name="company" autocomplete="organization" />
</div>
```

## Track conversions

The form dispatches a `lead:submitted` event on success. For GA4:

```html
<script is:inline>
  window.addEventListener('lead:submitted', () => window.gtag?.('event', 'generate_lead'));
</script>
```

Without JavaScript, visitors land on `/thanks` — use that page view as a conversion goal.

## What Formiz gives you

| | Free | Pro |
|---|---|---|
| Submissions | 50 / month | 2,000 / month |
| Email notifications | ✓ | ✓ |
| Lead inbox | ✓ | ✓ |
| Stages, notes, assignees | | ✓ |
| Telegram, Slack, Discord alerts | | ✓ |
| Auto-reply to the visitor | | ✓ |
| Webhooks (Make, n8n, Zapier) | | ✓ |
| File uploads, CSV export | | ✓ |

Data is stored in the EU (Frankfurt). See [formiz.app/pricing](https://formiz.app/pricing) for current plans.

## Project structure

```
src/
├── components/ContactForm.astro   # the form + progressive-enhancement script
├── layouts/Base.astro             # head, header, footer
├── pages/
│   ├── index.astro                # landing page
│   ├── thanks.astro               # no-JS redirect target
│   └── 404.astro
├── styles/global.css              # theme variables and styles
└── site.config.ts                 # all your content
```

## Commands

| Command | Action |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the site to `./dist/` |
| `npm run preview` | Preview the build locally |

## Learn more

- [Astro contact form guide](https://formiz.app/blog/astro-contact-form)
- [Astro Actions vs a form backend](https://formiz.app/blog/astro-actions-vs-form-backend)
- [Formiz docs](https://formiz.app/docs)

## License

MIT — use it for your own sites and client projects. A ⭐ on the repo helps others find it.
