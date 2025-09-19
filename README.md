## Project Structure

The project is structured as follows:

```
src
├── app (routes)
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── page.tsx
│   └...directories (pages)
│       └── ...files (page.tsx, layout.tsx, components, etc.)
├── assets
│   ├── css
│   │   ├── index.css
│   │   └── ...files.css (map, slider, etc.)
│   ├── images
│   │   ├── pages
│   │   └── ...directories (dots, blobs, etc.)
│   └── svgs
│       ├── icons
│       │   ├── Close.tsx
│       │   ├── LoadingSpinner.tsx
│       │   └── ...icons (trash, check, etc.)
│       └── ...directories or files.tsx
├── components
│   ├── common
│   │   └── ...directories or files.tsx (socials, cards, etc.)
│   ├── inputs
│   │   ├── Checkbox.tsx
│   │   ├── Input.tsx
│   │   ├── Radio.tsx
│   │   └── Select.tsx
│   ├── interactive
│   │   └── Button.tsx
│   ├── sections
│   │   └── directories or files.tsx (contact, faq, etc.)
│   └── template
│       ├── Footer.tsx
│       └── Header.tsx
├── constants
│   ├── _utils
│   │   └── queryKeys.ts
│   └── ...constants.ts (const SCREAMING_SNAKE_CASE)
├── hooks
│   ├── _utils.ts_
│   ├── queries (queries and mutations)
│   │   └── ...directories or files.ts (user, team, etc.)
│   └── ...directories or hook.ts for common hooks (auth, posts, etc.)
├── types
│   ├── _utils.ts
│   └── ...directories or files.ts
└── utils
    └── functions.ts
```

## Project dependencies

The project is using the following dependencies:
react
next
typescript
axios
@tanstack/react-query
tailwindcss
clsx
tailwind-merge
sonner
prettier - prettier-plugin-tailwindcss

"react": "^19"
React is the library used to create the user interface.

"next": "^15"
Next is the metaframework used to create the application.

"typescript": "^5" -D
Typescript is used for making the project type safe.

"axios": "^1"
Axios is used to make http requests.

"@tanstack/react-query": "^5"
TanstackQuery is used as the asynchronous state management library.

"@tanstack/react-query-devtools": "^5" -D
TanstackQuery devtools is used to debug the queries.

"react-hook-form": "^7"
React-hook-form is used for the form validation.

"zod": "^3" -D
Zod is a typescript library for data validation.

"@hookform/resolvers": "^5"
Hookform resolvers is used to link the form validation with the zod schema.

"react-select": "^5"
React-select is used for the select component.

"tailwindcss": "^4" -D
Tailwindcss v4 is used to style the project. No tailwind.config.js file is provided, as it is not necessary. All the configuration is done in the App.css file.

"clsx": "^2" -D
Clsx is used to display conditional classes.

"tailwind-merge": "^3" -D
Tailwind-merge is used to merge the tailwind classes.

"sonner": "^2"
Sonner is used to create the toast notifications.

"prettier": "^3" -D
Prettier is used to format the code.

"prettier-plugin-tailwindcss": "^0.6" -D
Prettier-plugin-tailwindcss is used to format the tailwind classes.

## Environment variables

The template uses environment variables to configure the application. The following variables are available:

- `NEXT_PUBLIC_SITE_NAME`: The name of the application.

To use these variables, you can create a `.env` file in the root directory of your project.

## Tailwind configuration

Tailwind v4 is used for styling the project. Any custom configuration should be added via the @theme directive in any css file, but preferably in the App.css.

## Query configuration

The default tanstack query should be configured in the root layout.tsx file. The queryClient is created with the default options, and the ReactQueryDevtools component is added to the application.

As for the queryKeys, the keys should be defined in the constants/utils/queryKeys.ts file. Using functions taking parameters and Object.assign for dynamic keys.

## @mcsoud/react-ui configuration

Importing the UI_OPTIONS object from the @mcsoud/react-ui package allows you to configure the default options for the useLaravelQuery hook.

Modal IDs are defined in the types/\_utils.ts file and referenced in the main.tsx file using the ModalsRegistration interface.

## Assets

Assets are stored in the src/assets directory.

The css directory contains the index.css file for the global styles and the fonts.css file for importing the fonts.

The images directory contains the images used in the project. The images should preferably be in the WebP format. Main reason why images aren't in the public directory is to be compiled by Vite so if an image is missing a runtime error will be thrown. Import the image in components and use it inside the src attribute.

The svgs directory contains the SVG files used in the project. Every svg file should be a typesafe React component.

## Components

Components are stored in the src/components directory.

Input components are the components used for all input fields.

Section components are the components used for common page sections.

Interactive components are the buttons, links, clickable elements, etc.

Template components are the components used for layouts and pages.

## Hooks

Common hooks are stored in the src/hooks directory.

Query hooks are the useQuery and useMutation hooks.

## Pages

Pages are stored in the src/app directory.

Each directory has a main component called \page.tsx and all other non components files should be prefixed with an underscore. (\_hooks.ts, \_data.ts, \_index.css etc...)

the \page.tsx component should include the useTitle hook for the document title, an h1 heading (hidden or not) and the Main component with the page id. Direct children of the Main should be sections with id of page followed by the section name (e.g. home-faqs).

## Types

Types are stored in the src/types directory.

The \_utils.ts file contains the types used in the project.

Create a new file for each type by it's name.

## Utils

Utils are stored in the src/utils directory.

Functions.ts is used for the functions that are used in multiple files.
