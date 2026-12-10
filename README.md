# International Path

A bilingual (English and Bengali) website for Marxist essays, analysis and
classics, published by Naya Antarjatik Prakashani.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- [Sanity](https://www.sanity.io) for content, with the Studio embedded at `/studio`
- [next-intl](https://next-intl.dev) for routing and translations (`en`, `bn`)
- [Tailwind CSS](https://tailwindcss.com) 4

## Getting started

Create a `.env` file with your Sanity project details:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-10-17 # optional
```

Then install dependencies and start the dev server:

```bash
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000) and the Studio at
[http://localhost:3000/studio](http://localhost:3000/studio).

## Scripts

| Command                  | What it does                              |
| ------------------------ | ----------------------------------------- |
| `npm run dev`            | Start the development server              |
| `npm run build`          | Build for production                      |
| `npm run start`          | Serve the production build                |
| `npm run lint`           | Run ESLint                                |
| `npm run format`         | Format the code with Prettier             |
| `npm run schema:extract` | Extract the Sanity schema                 |
| `npm run typegen`        | Generate TypeScript types from the schema |

## Project structure

```txt
messages/          UI translations (en.json, bn.json)
public/images/     Static images
src/app/           Routes: (public)/[locale] for the site, studio/ for Sanity Studio
src/components/    React components
src/data/          Static homepage content
src/i18n/          Locale routing and request config
src/sanity/        Sanity client, schema types and Studio structure
```

## License

This project is copyleft, under two licenses:

| What                                                                                | License                                                             | File                                   |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------------------------------------- |
| Source code                                                                         | [GNU AGPL-3.0-or-later](https://www.gnu.org/licenses/agpl-3.0.html) | [`LICENSE`](./LICENSE)                 |
| Written content (articles, essays, site copy, translations), unless otherwise noted | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)     | [`LICENSE-CONTENT`](./LICENSE-CONTENT) |

**Images are not covered.** Images in the Sanity media
library come from third parties and remain the property of their respective
owners. They are not licensed under either license above.

### Code

Copyright (C) 2026 Debol Mondal

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU Affero General Public License as published by the Free
Software Foundation, either version 3 of the License, or (at your option) any
later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See the [GNU Affero General Public License](./LICENSE) for
more details.

If you run a modified version of this site on a server, the AGPL requires you to
offer its users the corresponding source code.

### Content

Copyright (C) 2026 Naya Antarjatik Prakashani

Unless otherwise noted, written content is licensed under the Creative Commons Attribution-ShareAlike
4.0 International License. You may share and adapt it, including commercially,
as long as you give credit and release your adaptations under the same license.
