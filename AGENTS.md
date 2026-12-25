# Agent notes

Sidebar Spaces: an OpenCloud Web extension that adds one Files sidebar entry per project space,
indented under "Spaces". Read README.md first for the why and the behavior.

## Layout

- `src/index.ts`: app registration (`defineWebApplication`); turns the entries into `sidebarNav`
  extensions at `app.files.navItems`.
- `src/navItems.ts`: which spaces get an entry, and each entry's route, priority and active state.
- `src/sidebar.css`: the indent, a global stylesheet aimed at Web's sidebar markup.
- `tests/unit/`: Vitest tests built on web-client's own `buildSpace`.

## Rules

- Keep it small; no runtime dependencies. Name any new dependency in the change description with
  its reason.
- Use only public Web APIs: the extension registry, the spaces store and the router helpers from
  `@opencloud-eu/web-pkg`. The CSS is the one place that relies on Web's markup; keep it
  cosmetic, so a markup change can only lose the indent.
- Target the Web version the supported OpenCloud release ships. Check host APIs against that tag
  of opencloud-eu/web (currently v9.0.0), not `main`.
- `@opencloud-eu/*` packages and `vue` are provided by the host at runtime; keep them dev
  dependencies.
- `overrides` in package.json pin patched versions of build-time transitive dependencies. Drop a
  pin once the upstream range already resolves to a fixed version.
- Keep personal details (usernames, hostnames, home paths, server names) out of tracked files.

## Checks

Run `npm run check` before calling a change done: types, lint, format, unit tests and build.
