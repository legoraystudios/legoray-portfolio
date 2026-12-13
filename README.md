# Portfolio

Personal portfolio built with React, TypeScript, Vite and Tailwind CSS v4.

```sh
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # serve the build locally
npm run lint
```

## Editing

- **Text, links and stack:** `src/data/site.ts`
- **Projects:** add an entry to `projects` in the same file. The section and its nav link stay hidden while the list is empty.
- **Résumé:** put the PDF in `public/` and set `resumeUrl`. The button stays hidden while it is `null`.
- **Colours and fonts:** the `@theme` block in `src/index.css`
