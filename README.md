# Work Tracker front end

Fork of the team project at [efeAky/work-tracker-frontend](https://github.com/efeAky/work-tracker-frontend), with security fixes. It is not deployed on purpose.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Configuration

The browser only calls this app; `/api/*` is forwarded to the back end, which keeps the session in an HttpOnly cookie. Set the back-end address before `next build`:

```bash
API_URL=https://your-back-end.example.com   # default: http://localhost:5000
```

`NEXT_PUBLIC_API_URL`, the former name, still works as a fallback. Never put secrets in a `NEXT_PUBLIC_` variable: those are sent to the browser.

## Demo accounts

The two demo logins on the login page are view-only. The back end refuses every change they try to make (`DEMO_READ_ONLY`); this app shows a note and keeps the buttons from sending the request.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
