# VectorShift Pipeline Builder — Solution

## Running the app

### Backend (FastAPI)
```bash
cd backend
pip install fastapi uvicorn
uvicorn main:app --reload --port 8000
```

### Frontend (React)
```bash
cd frontend
npm install
npm start
```
App runs at http://localhost:3000

---

## What was built

### Part 1 — Node Abstraction
- `BaseNode.js`: shared component handling all styled rendering, dynamic handles (inputs/outputs), field types (text, select, textarea), accent colors, handle labels.
- All 4 existing nodes refactored to use `BaseNode`.

### Part 2 — Styling Overhaul
- Dark theme throughout (`#0f172a` bg, `#1e2535` cards, `#3b4a6b` borders).
- Inter font loaded from Google Fonts.
- Per-node accent colors on left border + handle dots.
- Toolbar redesigned with brand header, color-coded draggable chips with hover glow.
- ReactFlow controls/minimap dark-themed via CSS overrides.
- Edges styled blue (`#4f8ef7`), 2px, smoothstep animated.

### Part 3 — Dynamic Text Node
- Regex `{{variable}}` extraction runs on every keystroke.
- One `target` handle generated per unique variable, evenly spaced.
- Textarea auto-resizes vertically as content grows.
- `useUpdateNodeInternals` called after handle changes so ReactFlow recomputes layout.
- Variable tags shown as purple pills below the textarea.

### Part 4 — Backend + DAG Detection + Frontend Alert
- `POST /pipelines/parse` accepts `{ nodes, edges }` JSON body.
- Kahn's algorithm (BFS topological sort) detects cycles.
- Returns `{ num_nodes, num_edges, is_dag }`.
- Frontend `SubmitButton` POSTs nodes/edges, shows result card with node/edge counts and DAG status with color-coded alert (cyan ✅ or red ⚠️).

### New Node Types (5)
| Type | Icon | Purpose |
|------|------|---------|
| Filter | 🔍 | Conditional routing with pass/fail outputs |
| Transform | ⚡ | String operations (upper, lower, trim, etc.) |
| API Call | 🌐 | HTTP request node with method + URL |
| Merge | 🔀 | Combines up to 3 inputs with configurable separator |
| Note | 📌 | Sticky annotation node (no handles) |
