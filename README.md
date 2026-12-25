# Sidebar Spaces for OpenCloud

> [!WARNING]
> This repo lives on GitHub because that's where people are. Doesn't mean I like it: [fuck apartheid](https://bdsmovement.net/news/sign-pledge-boycott-microsoft%E2%80%99s-xbox). ¯\\\_(ツ)\_/¯

An OpenCloud Web app that lists your spaces in the Files sidebar, indented under "Spaces", so each
one is a single click away.

> [!CAUTION]
> This project was written entirely by AI (Claude, via Claude Code),
> including the code, tests and this README. It was tested by hand on one
> server (OpenCloud 9.3, OpenCloud Web 9.0.0). Read `src/` before trusting it.

Not affiliated with or endorsed by the OpenCloud project. If OpenCloud misbehaves, remove the app
and reproduce before reporting anything to OpenCloud.

## Why

The Files sidebar has fixed entries: Personal, Favorites, Shares, Spaces and Deleted files. A space
is always two clicks away: first "Spaces", then the space. There is no setting to pin spaces.

## How it works

- OpenCloud Web builds the Files sidebar from `sidebarNav` extensions registered at the extension
  point `app.files.navItems`; Files registers its own entries the same way. This app registers one
  more entry per project space you can see.
- The entries follow Web's spaces store, so new, renamed and removed spaces update without a
  reload. Disabled spaces get no entry.
- They sort between "Spaces" (priority 40) and "Deleted files" (50), alphabetically.
- An entry is highlighted while you are anywhere inside its space. "Spaces" stays highlighted too,
  because Files marks it active on every space page.
- A few lines of CSS indent the entries. They target Web's own sidebar markup, so a future Web
  version may drop the indent; the entries keep working.

## Compatibility

Built against `@opencloud-eu/web-pkg` 9.0.0, the Web version that OpenCloud 9.3 ships. The host
provides `web-pkg`, `web-client` and `vue` at runtime; they are not bundled.

## Build

Requires Node.js 24 and npm.

```bash
npm install
npm run check   # types, lint, format, unit tests, build
```

`npm run build` writes the app to `dist/`.

## Install

Copy `dist/` to a folder named `sidebar-spaces` in OpenCloud's web apps directory (the path set by
`WEB_ASSET_APPS_PATH`, for example `/var/lib/opencloud/web/assets/apps/sidebar-spaces`), then
restart OpenCloud and reload the browser.

## License

GPL-3.0-only. See `LICENSE`.
