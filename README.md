# VectorShift Pipeline Builder

A visual drag-and-drop pipeline editor where you connect nodes — inputs, LLMs, filters, transformations — into a directed graph. When you're done, clicking Submit sends the graph to a FastAPI backend that counts nodes/edges and checks whether the graph is a DAG (no cycles).

The frontend is React + ReactFlow. The backend is FastAPI + Pydantic. There is no database.

---

## How to Run

**Frontend** (requires Node 18+):

```bash
cd frontend
npm install
npm start
```

Runs at `http://localhost:3000`.

**Backend** (requires Python 3.10+):

```bash
cd backend
pip install fastapi uvicorn pydantic
uvicorn main:app --reload
```

Runs at `http://localhost:8000`. Both must be running for Submit to work.

---

## Folder & File Map

### `frontend/src/`

| File | What it does |
|---|---|
| `App.js` | Root component. Renders `<Sidebar>` left and `<PipelineUI>` right. No logic here. |
| `index.js` | React entry point. Mounts `<App>` into `#root`. |
| `store.js` | Zustand store. Owns `nodes`, `edges`, and all mutation actions. Single source of truth for graph state. |
| `ui.js` | The ReactFlow canvas. Handles drop events, maps node type strings to component classes, registers `edgeTypes`. |
| `submit.js` | `useSubmit` hook. Reads nodes/edges from the store, POSTs to the backend, manages `result`/`loading`/`error` state. |
| `nodeConfig.js` | Static config for all 9 node types: label, pin color, background color, tilt angle. Read by the sidebar, sticky wrapper, and sidebar node rows. |
| `components/Sidebar.jsx` | Left panel. Renders the search box, the node list (via `SidebarNode`), the Submit button, and the result modal. |
| `components/SidebarNode.jsx` | One draggable row in the sidebar. Sets `dataTransfer` on drag so the canvas knows what type to create. |
| `components/StickyNode.jsx` | The sticky-note shell every canvas node uses. Reads `nodeConfig` to set CSS custom properties for color/rotation. |
| `components/Pin.jsx` | The decorative pushpin at the top of each sticky note. Pure visual. |
| `components/CustomEdge.jsx` | Custom ReactFlow edge. Draws a bezier path with a dashed stroke and a custom SVG arrowhead. |
| `components/ResultModal.jsx` | Overlay shown after Submit. Displays node count, edge count, and DAG status — or an error if the backend is unreachable. |
| `nodes/BaseNode.js` | Abstraction shared by all 9 node types. Places `Handle` elements and delegates visual rendering to `StickyNode`. |
| `nodes/textNode.js` | The Text node. Has auto-resize textarea and `{{variable}}` detection that creates input handles dynamically. |
| `nodes/inputNode.js` | Input node. One output handle, a text field for the variable name. |
| `nodes/outputNode.js` | Output node. One input handle, a text field for the output name. |
| `nodes/llmNode.js` | LLM node. Two fixed input handles (system, prompt), one output handle. |
| `nodes/filterNode.js` | Filter node. One input, one output, a dropdown to pick filter type. |
| `nodes/mergeNode.js` | Merge node. Two inputs, one output. |
| `nodes/dataMapperNode.js` | Data Mapper node. One input, one output, a key/value pair field. |
| `nodes/validatorNode.js` | Validator node. One input, one output, a rules textarea. |
| `nodes/delayNode.js` | Delay node. One input, one output, a number field for delay in ms. |
| `utils/textUtils.js` | Two functions used only by `textNode`: `extractVariables` (regex match on `{{...}}`) and `computeNodeWidth` (width from longest line length). |
| `styles/app.module.css` | Two-column layout: sidebar + canvas. |
| `styles/sidebar.module.css` | Sidebar styles: header, search, node rows, submit button. |
| `styles/node.module.css` | Sticky-note styles: the card, pin, color theming, textarea, variable badges. |
| `styles/flow.module.css` | Canvas wrapper styles, ReactFlow overrides for connection line and animated edge dashes. |
| `styles/modal.module.css` | Result modal styles: backdrop blur, slide-up animation, list layout, error state. |

### `backend/`

| File | What it does |
|---|---|
| `main.py` | The entire backend. FastAPI app, CORS config, `Pipeline` Pydantic model, `_build_adjacency`, `_has_cycle`, and two routes. |

---

## Code Flow: Adding a Node to the Canvas

**1. Drag starts in `SidebarNode.jsx`.**

`onDragStart` fires and calls `e.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }))`. The cursor changes to `grabbing`. This is the only thing `SidebarNode` does — it encodes the type string into the drag event.

**2. The canvas receives the drop in `ui.js`.**

`onDrop` (a `useCallback` attached to the `<div ref={reactFlowWrapper}>` wrapper) fires. It reads `event.dataTransfer.getData('application/reactflow')`, parses it, and extracts `type`.

**3. Canvas coordinates are computed.**

`reactFlowInstance.project()` converts the raw `clientX`/`clientY` mouse position into ReactFlow's internal coordinate space, accounting for pan and zoom. The offset from `reactFlowWrapper.current.getBoundingClientRect()` ensures the position is relative to the canvas, not the whole window.

**4. A node ID is generated.**

`getNodeID(type)` (from the Zustand store) reads the `nodeIDs` counter for that type, increments it, and returns a string like `"llm-1"` or `"text-3"`. IDs are per-type and monotonically increasing.

**5. The node is added to state.**

`addNode({ id: nodeID, type, position, data: getInitNodeData(nodeID, type) })` writes `{ id, nodeType }` into `data` and appends the node object to the `nodes` array in the store.

**6. ReactFlow renders it.**

`nodeTypes` in `ui.js` maps the `type` string to a component class (e.g., `"llm"` → `LLMNode`). ReactFlow instantiates the component and positions it on the canvas at the dropped coordinates.

---

## Code Flow: Connecting Two Nodes

**1. User drags from a source handle.**

ReactFlow tracks the drag internally. During drag, it renders a connection line styled with `connectionLineStyle` (dashed grey, same as edges) and `connectionLineType="bezier"`.

**2. User releases on a target handle.**

ReactFlow calls `onConnect` with a `connection` object containing `{ source, sourceHandle, target, targetHandle }`.

**3. `onConnect` in `store.js` writes the edge.**

```js
onConnect: (connection) => {
  set({
    edges: addEdge(
      { ...connection, type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' } },
      get().edges
    ),
  });
},
```

`addEdge` (from ReactFlow) deduplicates and appends. The edge type is set to `'smoothstep'`.

**4. `edgeTypes` intercepts.**

In `ui.js`, `const edgeTypes = { smoothstep: CustomEdge }` overrides the built-in smoothstep renderer with `CustomEdge`. The store never needs to know this — it keeps setting `type: 'smoothstep'`, and ReactFlow routes it to the custom component.

**5. `CustomEdge.jsx` renders the edge.**

It receives the resolved source/target coordinates and calls `getBezierPath` to compute the SVG path string. It renders a `<BaseEdge>` with a dashed stroke and a custom `<marker>` arrowhead.

---

## Code Flow: Submit Button

**1. Button click in `Sidebar.jsx`.**

`onClick={onSubmit}` calls `onSubmit` from `useSubmit()`. The button immediately becomes disabled and shows `"Analysing…"`.

**2. `useSubmit` in `submit.js` sends the request.**

```js
const res = await fetch(`http://localhost:8000/pipelines/parse`, {
  method:  'POST',
  headers: { 'Content-Type': 'application/json' },
  body:    JSON.stringify({ nodes, edges }),
});
```

`nodes` and `edges` are read directly from the Zustand store via a shallow selector. Each node object is the full ReactFlow node (includes `id`, `type`, `position`, `data`). Each edge object includes `id`, `source`, `target`, `sourceHandle`, `targetHandle`.

**3. FastAPI receives the request at `POST /pipelines/parse`.**

The `Pipeline` Pydantic model accepts `nodes: list[Any]` and `edges: list[Any]` — it takes whatever shape ReactFlow sends without constraining it.

**4. DAG check runs.**

`_build_adjacency` builds `{ nodeId: [targetId, ...] }` from the edge list. `_has_cycle` runs DFS on the resulting adjacency dict. The response is:

```json
{ "num_nodes": 4, "num_edges": 3, "is_dag": true }
```

**5. `ResultModal.jsx` displays the result.**

`setResult(await res.json())` updates state in `useSubmit`. `Sidebar.jsx` passes `result` to `<ResultModal>`, which renders a modal card with Nodes, Edges, and "Is a DAG?" rows. If `fetch` throws (backend unreachable), `setError(err.message)` fires instead, and the modal shows a "Connection Failed" error state.

Clicking the backdrop or the Close button calls `clearResult`, which sets both `result` and `error` back to `null`, unmounting the modal.

---

## BaseNode Abstraction

`BaseNode.js` is the shared skeleton for all 9 node types. It does two things: place the `Handle` elements at evenly-distributed vertical positions along the node's left/right edges, and delegate all visual rendering to `StickyNode`.

```js
export const BaseNode = ({ id, nodeType, inputs = [], outputs = [], children, style }) => {
```

`inputs` and `outputs` are arrays of handle descriptor objects, each with at minimum an `id` field. Vertical position is computed by `handleTop`:

```js
const handleTop = (list, i) => ({
  top: `${((i + 1) / (list.length + 1)) * 100}%`,
});
```

This distributes handles evenly regardless of how many there are — one handle sits at 50%, two at 33%/67%, and so on.

`StickyNode` receives `nodeType` to look up the color config, `nodeNumber` (the zero-padded suffix of the node ID), and `style` to allow per-node width overrides.

Here's how `LLMNode` uses it:

```js
export const LLMNode = ({ id }) => (
  <BaseNode
    id={id}
    nodeType="llm"
    inputs={[{ id: `${id}-system` }, { id: `${id}-prompt` }]}
    outputs={[{ id: `${id}-response` }]}
    style={{ width: 210 }}
  >
    <span>Connect a system prompt and user prompt to generate a response.</span>
  </BaseNode>
);
```

Two input handles, one output, fixed width of 210px, and a static instruction label as `children`.

---

## Text Node Special Logic

`TextNode` does two things no other node does: it resizes its textarea to fit content, and it parses the text to create dynamic input handles.

**Auto-resize** — a `useEffect` watches `currText` and sets the textarea height to its `scrollHeight` after each keystroke:

```js
useEffect(() => {
  const ta = textareaRef.current;
  if (!ta) return;
  ta.style.height = 'auto';
  ta.style.height = `${ta.scrollHeight}px`;
}, [currText]);
```

The textarea starts at `min-height: 28px` and grows downward. `resize: none` is set in CSS so users can't manually resize it.

**Variable detection** — `extractVariables` in `textUtils.js` runs this regex over the textarea value:

```js
const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
```

It collects unique captures into a `Set` to deduplicate. The result is memoized:

```js
const variables = useMemo(() => extractVariables(currText), [currText]);
```

Walk-through for typing `{{name}}`:

1. `currText` updates to `"{{name}}"`.
2. `useMemo` re-runs `extractVariables`, which matches `name` and returns `["name"]`.
3. `varHandles` becomes `[{ id: "text-1-name", label: "name" }]`.
4. `BaseNode` receives this as `inputs` and renders a `Handle` at 50% height on the left edge.
5. A second `useEffect` calls `updateNodeInternals(id)` whenever `variables.length` changes, telling ReactFlow to re-measure handle positions.
6. A badge `{{name}}` appears below the textarea via `.varBadges` / `.varBadge`.

Node width is also derived from the text — `computeNodeWidth` finds the longest line, multiplies by ~7px/character, clamps to 200–480px, and passes the result as `style={{ width: nodeWidth }}` to `BaseNode`.

---

## State Management

The Zustand store in `store.js` holds everything:

```
nodes: []         — array of ReactFlow node objects
edges: []         — array of ReactFlow edge objects
nodeIDs: {}       — per-type counters for ID generation, e.g. { llm: 2, text: 1 }
```

The key actions:

- `getNodeID(type)` — increments `nodeIDs[type]` and returns `"${type}-${count}"`.
- `addNode(node)` — appends a node to `nodes`.
- `onNodesChange(changes)` — delegates to ReactFlow's `applyNodeChanges`, handling moves, resizes, and deletions.
- `onEdgesChange(changes)` — same, via `applyEdgeChanges`.
- `onConnect(connection)` — creates a new edge via `addEdge` with fixed styling.
- `updateNodeField(nodeId, fieldName, fieldValue)` — maps over `nodes` and patches `node.data[fieldName]` for the matching ID.

Zustand was chosen because it has no boilerplate — no actions, reducers, or providers to wire up. Any component calls `useStore(selector, shallow)` and gets the slice it needs. The `shallow` comparator prevents re-renders when unrelated parts of the store update.

---

## Edge Rendering (CustomEdge)

`CustomEdge.jsx` is registered in `edgeTypes` as the handler for the `'smoothstep'` type, overriding ReactFlow's default. The store continues to write `type: 'smoothstep'` on edges — nothing in `store.js` changes.

The path is computed by ReactFlow's `getBezierPath`, which produces smooth S-curves given the source/target positions and the handle orientations.

The arrowhead is a custom inline SVG `<marker>`:

```jsx
<marker
  id={markerId}
  markerWidth={ARROW_W}
  markerHeight={ARROW_H}
  refX={ARROW_W - 0.5}
  refY={ARROW_H / 2}
  orient="auto"
  markerUnits="userSpaceOnUse"
>
  <path d={`M0,0 L${ARROW_W},${ARROW_H / 2} L0,${ARROW_H} Z`} fill={ARROW_COLOR} />
</marker>
```

`markerUnits="userSpaceOnUse"` means `markerWidth`/`markerHeight` are in canvas pixels, not a ratio of stroke width. This keeps the arrowhead a fixed 9×9px regardless of zoom.

`refX={ARROW_W - 0.5}` positions the triangle's tip (its rightmost point) at the path endpoint. The 0.5px pullback prevents the very tip of the triangle from overshooting.

Every edge gets a unique marker ID (`cf-arrow-${id}`). SVG markers live in the document's `<defs>` and are referenced by ID — if two edges shared the same ID, the second one would silently overwrite the first, causing arrowhead styles to bleed across edges. Per-edge IDs isolate them.

---

## DAG Check (Backend)

The check runs in `_build_adjacency` + `_has_cycle` in `main.py`.

`_build_adjacency` creates an adjacency dict from the edge list:

```python
adj: dict[str, list[str]] = {n["id"]: [] for n in nodes}
for e in edges:
    src, tgt = e.get("source"), e.get("target")
    if src in adj:
        adj[src].append(tgt)
```

Every node starts with an empty neighbor list. Edges populate it. Nodes that no edge points out of have empty lists; they're still present so the DFS visits them.

`_has_cycle` uses the standard DFS white(0)/grey(1)/black(2) three-color algorithm:

```python
def dfs(node: str) -> bool:
    state[node] = 1                        # mark in-progress
    for neighbor in adj.get(node, []):
        if neighbor not in state: continue
        if state[neighbor] == 1: return True   # back edge = cycle
        if state[neighbor] == 0 and dfs(neighbor): return True
    state[node] = 2                        # mark done
    return False

return any(dfs(n) for n in state if state[n] == 0)
```

Grey (state 1) means "we're currently on this node's DFS path." If we encounter a grey node as a neighbor, we've found a back edge — a path from a descendant back to an ancestor — which means there's a cycle. The outer `any(dfs(n) for n in state if state[n] == 0)` ensures disconnected subgraphs are all visited, not just nodes reachable from a single root.

In a pipeline context, a cycle means a node's output depends on its own eventual output — an infinite loop. The check matters because pipelines are meant to be executed top-to-bottom; a cycle makes execution order undefined and breaks any topological sort you'd use to schedule execution.
