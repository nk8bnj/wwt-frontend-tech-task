# WinWinTravel

## Review the implementation

Run `pnpm install --frozen-lockfile` and `pnpm dev`, then open http://localhost:3000.
The project pins pnpm 10.31.0. Run `pnpm exec vitest run` for the automated tests.

1. Open **Filters**, select options in several groups and click **Apply**.
2. Choose **Apply new filter**. The homepage shows the confirmed selection as JSON.
3. Reopen the form, change a selection and click **Apply**. Choose **Use old filter** or press Escape to return to the draft. Close the form to discard it.
4. To clear the saved selection, use **Reset all settings**, then apply and confirm.

The form renders the groups supplied by `src/shared/temp/filterData.json`. React Query caches the available options. Zustand holds the confirmed selection in memory until the page reloads. Empty groups are omitted from the output.

## Task

### What needs to be done

The API provides filter data located in the file `filterData.json`

Based on this data, create a filter modal window — [Figma design](https://www.figma.com/file/cnBVURUTntc8peGEfKexoY/WWT-Test-task?type=design&node-id=0%3A1&mode=design&t=GZ0EY5BJ6KB7iy02-1)

The design should closely follow the layout. If indentations differ slightly in the layout — make them consistent across the modal

The modal window should be opened via a button on the homepage

When opening the filter modal, if the user has already selected some data previously, it should be pre-filled in the modal

The user should be able to modify the data and click the `Apply` button. This action should open a confirmation dialog

- If the user confirms the changes — the selected data should be saved to the global state (`App`)
- If the user cancels — keep the previously saved data without applying the new changes

Display the current selected filter data on the homepage in JSON format (no design required, just for debug/visibility)

The project must include a GitHub Action that automatically checks the code

Types:

- `FilterItem` — input data format from API / `filterData.json`
- `SearchRequestFilter` — output data format to be displayed on the homepage

### What technologies to use

Required:

- Git with `Conventional Commits`
- Semantic HTML layout
- React
- react-query
- tailwindcss
- i18n
- zustand

You may use other technologies already installed in the project, or install additional ones if needed

If you install any new technology, describe why you added it and what it’s used for in some file

### How to submit the task

- Create a **public** copy(not fork) of the repository, preserving the full commit history
- Complete the task in this private repository
- Inform HR that the task is complete and ready for review

Also, please let us know upfront whether you would like detailed feedback (what exactly was wrong and a score), or if a simple acceptance or rejection response is sufficient

## How to set up the project

All scripts described below (except for _**dependency installation**_) can be used with pnpm instead of npm. They work the same way

### Installing dependencies

After downloading the project's source code, you need to install the dependencies. To do this, you can use the following command:

```shell
pnpm i
# or
pnpm install
```

### Run

To start the project for development, use the script `dev`:

```shell
npm run dev
```

This script automatically refreshes the page after you make changes in the code and works quickly with `vite`.

### Build

To compile the project, use the script `build`:

```shell
npm run build
```

After executing this script, you will have a folder `dist` in which the project's output files will be located, which can be uploaded to hosting.

Also, to see how the compiled version of the program looks, you can use the script `preview`.

```shell
npm run preview
```

## Additional dependencies

- `@fontsource-variable/inter` bundles the Inter typeface used in Figma so the browser can load all required weights without contacting a third-party font service.
