# Max's Abode

Max's Abode is the personal portfolio of Kyaw Tay Za (Maxy), a junior developer based in Bangkok. The homepage is a pixel-art arcade where visitors can browse software, data science, and applied AI projects, follow a career timeline, and read articles about the work behind them.

The site is built with Next.js, React, TypeScript, and Tailwind CSS. It includes English and Thai views and a **Motion sickness proof** setting that skips the arcade zoom transitions and stops automatic project rotation.

## Run locally

```sh
npm ci
npm run dev
```

Open the [local homepage](http://localhost:3000) or the [Thai homepage](http://localhost:3000/th).

## Search and sharing

Set `NEXT_PUBLIC_SITE_URL` to the public site origin in the deployment's build environment. The build uses it for canonical links, English and Thai language alternates, the homepage social preview image, and the sitemap.
