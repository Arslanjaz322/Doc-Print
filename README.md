# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Deploying to Cloudflare Workers

`wrangler.jsonc` points at the Nitro build output. In Cloudflare (Workers Builds) use:

- Build command: `npm install && npm run build`
- Deploy command: `npx wrangler deploy`

The Worker name in `wrangler.jsonc` (`doc-print`) must exactly match the Worker/project name in Cloudflare, otherwise Workers Builds fails the deploy and the site (and any custom domain attached to it) stops loading. If you rename the Worker in Cloudflare, change `name` in `wrangler.jsonc` to match.
