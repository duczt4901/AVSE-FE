# Frontend architecture conventions

## Structure
- `app/`: composition root, providers, routing, layouts, and global styles.
- `shared/`: cross-feature primitives (auth, api client, ui, constants, util types).
- `features/`: business modules with local `api`, `queries`, `mutations`, `types`, and `components`.
- `widgets/`: cross-page composed UI blocks (page header, account menu).
- `pages/`: route-level page entry points.

## Rules
- Keep pages thin; delegate to feature components.
- Keep permission logic inside `shared/auth` hooks/primitives.
- Keep API and asynchronous fetching outside rendering components.
- Use semantic design tokens from `app/styles/tokens.css`.
- Use subtle motion only (`animate-in`, short durations) and honor reduced-motion media query.
