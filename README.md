# TaskFlow

A responsive task manager built with React, TypeScript, Vite, Tailwind CSS, Ion UI and Lucide icons.

Create, edit and delete tasks, set priorities, and filter by completion status. The progress bar tracks the whole list. Switch themes from the header.

## Run locally

Use Node.js 22.16 or a compatible newer version and npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to type-check and build into `dist/`. Use `npm run preview` to test the production build locally.

## Storage

Tasks and theme preferences stay in localStorage under `taskflow.tasks` and `taskflow.theme`. Data is specific to the browser and origin. Clearing site data removes saved tasks. There is no backend or account sync.

New visitors start with five editable examples. Deleting all tasks keeps the list empty across reloads.

## Components

The button, badge, progress bar, tabs and dot matrix background in `src/components/ui/` are adapted from [Ion UI](https://github.com/amirvishwas/ion-ui). See the [Ion UI license](src/components/ui/LICENSE).
