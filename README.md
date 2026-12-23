# Taskkeeper

[taskkeeper.braican.com](https://taskkeeper.braican.com/)

People should pay you, so you should know how much they owe you.

## Requirements

## Installation and development

## Available Scripts

- `npm run dev`: start the Next.js dev server
- `npm run lint`: run ESLint
- `npm run preview`: build and run the app locally in the Cloudflare Workers runtime
- `npm run deploy`: build and deploy to Cloudflare

## Hosting

The app runs on Cloudflare Workers through the [OpenNext adapter](https://opennext.js.org/cloudflare). The Worker is configured in `wrangler.jsonc`.

`NEXT_PUBLIC_POCKETBASE_URL` is inlined at build time, so set it as a build variable rather than a Worker variable. It defaults to the production instance.
