# Frontend

The frontend is a React + TypeScript single-page application optimized for independent deployment on AWS Amplify.

## Module Layout

- `src/pages/`: route-level pages and page-local components.
- `src/components/`: reusable layout, charts, and shared UI primitives.
- `src/features/`: Redux slices, typed feature models, and API wrappers.
- `src/services/`: backend integration and auth-adjacent clients.
- `src/hooks/`: reusable data + UI hooks.
- `src/store/`: Redux store bootstrap and root reducer.
- `src/config/`: environment configuration and Amplify-facing runtime settings.

## Routing

- `/` dashboard
- `/campaigns` campaign table and charts
- `/campaigns/:id` campaign details
- `/assistant` conversational AI
- `/insights` recommendations + anomalies + correlations
- `/reports` executive summaries
- `/settings` environment/auth diagnostics

## Data Flow Pattern

1. Page uses feature hook (`useCampaigns`, `useAnalytics`, etc.).
2. Hook calls typed API wrapper or reads Redux state.
3. Slice updates global state.
4. UI components stay presentation-focused and reusable.

## State Management

- Redux Toolkit for global product state.
- Local component state for forms and transient UI behavior.

## Styling and Visualization

- Base CSS in `styles/globals.css`.
- Chart components in `components/charts` abstract Recharts usage.
- Shared table, loading, and error components for consistent UX.

## Amplify Compatibility

- Build uses `frontend/amplify.yml`.
- Runtime variables exposed via `VITE_*` environment variables.
- Frontend can be deployed standalone as long as `VITE_API_BASE_URL` points to backend API Gateway URL.
