## Feature-Sliced Design (FSD) in this project

This project follows Feature-Sliced Design to organize code by business domains and responsibilities instead of technical layers. The import flow is top-down:

`shared → entities → features → widgets → pages → app`

Avoid reverse imports (e.g., a `feature` importing a `widget`). Cross-domain knowledge lives at higher layers only.

### Architecture at a glance

```
                           +-------------------------+
                           |          app            |
                           | providers, router, CSS  |
                           +------------+------------+
                                        |
                                 composes pages
                                        v
                           +-------------------------+
                           |          pages          |
                           | route-level composition |
                           +------------+------------+
                                        |
                                 composes widgets
                                        v
                           +-------------------------+
                           |         widgets         |
                           | multi-feature UIs       |
                           +------------+------------+
                                        |
                                   use features
                                        v
                           +-------------------------+
                           |         features        |
                           | user actions/flows      |
                           +------------+------------+
                                        |
                                  compose entities
                                        v
                           +-------------------------+
                           |         entities        |
                           | domain state + API + UI |
                           +------------+------------+
                                        |
                                   use shared
                                        v
                           +-------------------------+
                           |          shared         |
                           | ui, lib, api base       |
                           +-------------------------+
```

### Layers and responsibilities

- **shared**: Cross-cutting, framework-agnostic utilities and UI primitives. No business logic.
  - `shared/api`: base API client (RTK Query base or fetch wrappers)
  - `shared/lib`: helpers and hooks (e.g., `useDebouncedValue`, `utils`)
  - `shared/ui`: design system components (button, input, dialog, etc.)
- **entities**: Domain primitives (state, API, and base UI for a domain object).
  - Example: `entities/article` and `entities/user`
  - `api/`: endpoints (RTK Query or fetch layer)
  - `model/`: slice, thunks, selectors, types
  - `ui/`: low-level components like `ArticleCard`
- **features**: User-facing actions/flows that compose entities.
  - Example: `article-search`, `article-pagination`, `article-create|edit|delete`, `login`
  - `model/`: hooks and logic to implement the feature
  - `ui/`: feature components like `ArticleSearch`, `ArticlePagination`
- **widgets**: Larger composite UI that combine multiple features/entities for a use-case.
  - Example: `widgets/articleList` (search + pagination + cards)
  - `model/`: orchestration glue for the widget scope
  - `ui/`: widget components like `ArticleList`
- **pages**: Route-level composition of widgets/features for a page.
  - Example: `HomePage`, `LoginPage`, `ArticleReadPage`, `ArticleEditPage`
- **app**: Application shell and global wiring (providers, router, store, global styles).

### How this repo maps to FSD

```
src/
  app/                 ← app layer (providers, router, store, styles)
  pages/               ← pages layer (route-level composition)
  widgets/             ← widgets layer (e.g., articleList, header)
  features/            ← features layer (search, pagination, CRUD, login)
  entities/            ← entities layer (article, user: api/model/ui)
  shared/              ← shared layer (ui components, lib hooks, api base)
```

### Directory contracts inside a unit

- `api/`: network access and contracts
- `model/`: domain state, thunks, selectors, hooks
- `ui/`: presentational/interactive components
- `lib/`: unit-specific helpers (optional)
- `index.ts`: re-export public API of the unit

### Dependency rules (what can import what)

- `app`: may import anything to wire the app, but keep it free of business logic
- `pages`: can import `widgets`, `features`, `entities`, `shared`
- `widgets`: can import `features`, `entities`, `shared`
- `features`: can import `entities`, `shared`
- `entities`: can import `shared`
- `shared`: imports nothing from above

Import direction summary:

```
app     → pages, widgets, features, entities, shared
pages   → widgets, features, entities, shared
widgets → features, entities, shared
features→ entities, shared
entities→ shared
shared  → (no upward imports)
```

### Why this design

- Avoids duplicated responsibilities and side-effects by keeping clear ownership per layer.
- Minimizes re-renders by colocating transient UI state in features/widgets and keeping selectors narrow.
- Enforces stable boundaries: entities own domain contracts; features compose behavior; widgets compose UI flows; pages map to routes; app wires providers.

### Conventions we follow

- Public API per unit via `index.ts` re-exports; consumers import only from the unit root.
- UI in `entities/ui` is domain-scoped and low-level; UI in `features/ui` expresses actions/flows; `widgets/ui` composes them for pages.
- Keep `shared` free of domain terms. If a util mentions a domain concept, it belongs in `entities` or `features`.
- Put state that multiple features need into `entities` slices; keep transient input state inside features/widgets.

---
