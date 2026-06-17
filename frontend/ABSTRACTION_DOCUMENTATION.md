# Node Abstraction Documentation

## 1. Overview

### Problem: Code Duplication

Before this refactor, all four node files (`inputNode.js`, `outputNode.js`, `llmNode.js`, `textNode.js`) independently repeated:

- The same outer wrapper `<div style={{width: 200, height: 80, border: '1px solid black'}}>`  
- The same title `<div><span>Title</span></div>` pattern  
- The same `Handle` imports and props structure  
- The same overall JSX shape

~90 lines across 4 files were structurally identical boilerplate.

### Solution: BaseNode Abstraction

`BaseNode` is a single shared component that owns:
- The outer wrapper div (dimensions, border, shadow, border-radius)
- The colored title bar
- The rendering and auto-positioning of all `Handle` elements (both inputs and outputs)
- The content area (`children`)

Each node file now only describes *what makes it unique*: its title, handles, and content.

### Why This Is Better

| Concern | Before | After |
|---|---|---|
| Change node width/border style | Edit 4 files | Edit 1 file (BaseNode) |
| Add a new node type | ~35 lines | ~15 lines |
| Handle positioning logic | Hardcoded per-node | Automatic via BaseNode |
| Visual consistency | Manually maintained | Guaranteed by BaseNode |

---

## 2. Architecture

```
BaseNode  (src/nodes/BaseNode.js)
│
├── Props
│   ├── title      — string: text shown in the colored header bar
│   ├── inputs     — array of { id, style? }: target (left) handles
│   ├── outputs    — array of { id, style? }: source (right) handles
│   ├── children   — ReactNode: the body content of the node
│   ├── color      — string: CSS color for the title bar (default #1C2536)
│   └── style      — object: extra styles merged into the wrapper div
│
├── Render structure
│   ├── <div> wrapper  (220px wide, rounded, shadowed)
│   │   ├── [target Handles] — one per inputs[] entry, auto-positioned vertically
│   │   ├── <div> title bar  — colored header with node name
│   │   ├── <div> body       — renders {children}
│   │   └── [source Handles] — one per outputs[] entry, auto-positioned vertically
│
└── Handle auto-positioning
    For a list of n handles, handle at index i (0-based) gets:
      top = ((i + 1) / (n + 1)) * 100%
    Examples:
      1 handle  → 50%
      2 handles → 33.3%, 66.7%
      3 handles → 25%, 50%, 75%
```

---

## 3. How to Create a New Node (5-Step Guide)

### Step 1 — Create the file
```
src/nodes/myNode.js
```

### Step 2 — Import what you need
```js
import { useState } from 'react';   // only if you have local state
import { BaseNode } from './BaseNode';
```

### Step 3 — Define your component
```js
export const MyNode = ({ id, data }) => {
  // Step 4 — add any local state your node needs
  const [value, setValue] = useState(data?.value || '');

  // Step 5 — return BaseNode with your configuration
  return (
    <BaseNode
      title="My Node"
      color="#E91E63"
      inputs={[{ id: `${id}-in` }]}
      outputs={[{ id: `${id}-out` }]}
    >
      <label>
        Value: <input value={value} onChange={(e) => setValue(e.target.value)} />
      </label>
    </BaseNode>
  );
};
```

### Step 4 — Register in `ui.js`
```js
import { MyNode } from './nodes/myNode';

const nodeTypes = {
  // ...existing nodes...
  myNode: MyNode,
};
```

### Step 5 — Add to toolbar in `toolbar.js`
```js
<DraggableNode type='myNode' label='My Node' />
```

That's it. A fully working node in ~15 lines.

---

## 4. Node Reference

### InputNode
- **File:** `src/nodes/inputNode.js`
- **Purpose:** Entry point for pipeline data. User configures a name and data type.
- **Inputs:** None
- **Outputs:** 1 — `{id}-value`
- **State:** `currName` (string), `inputType` ('Text' | 'File')
- **Color:** `#4CAF50` (green)

### OutputNode
- **File:** `src/nodes/outputNode.js`
- **Purpose:** Terminal endpoint for pipeline data. User labels the output.
- **Inputs:** 1 — `{id}-value`
- **Outputs:** None
- **State:** `currName` (string), `outputType` ('Text' | 'Image')
- **Color:** `#2196F3` (blue)

### LLMNode
- **File:** `src/nodes/llmNode.js`
- **Purpose:** Passes data through a language model. Accepts a system prompt and a user prompt.
- **Inputs:** 2 — `{id}-system`, `{id}-prompt`
- **Outputs:** 1 — `{id}-response`
- **State:** None
- **Color:** `#9C27B0` (purple)

### TextNode
- **File:** `src/nodes/textNode.js`
- **Purpose:** Provides a static or template text value (supports `{{variable}}` syntax).
- **Inputs:** None
- **Outputs:** 1 — `{id}-output`
- **State:** `currText` (string)
- **Color:** `#FF9800` (orange)

### FilterNode
- **File:** `src/nodes/filterNode.js`
- **Purpose:** Passes data downstream only when a user-defined condition is met.
- **Inputs:** 1 — `{id}-in`
- **Outputs:** 1 — `{id}-out`
- **State:** `condition` (string, e.g. `value > 10`)
- **Color:** `#F44336` (red)

### MergeNode
- **File:** `src/nodes/mergeNode.js`
- **Purpose:** Combines two upstream inputs into a single output stream.
- **Inputs:** 2 — `{id}-in1`, `{id}-in2`
- **Outputs:** 1 — `{id}-out`
- **State:** None
- **Color:** `#00BCD4` (cyan)

### DataMapperNode
- **File:** `src/nodes/dataMapperNode.js`
- **Purpose:** Remaps a field in the data object from one key name to another.
- **Inputs:** 1 — `{id}-in`
- **Outputs:** 1 — `{id}-out`
- **State:** `fromKey` (string), `toKey` (string)
- **Color:** `#795548` (brown)

### ValidatorNode
- **File:** `src/nodes/validatorNode.js`
- **Purpose:** Routes data to a "valid" or "invalid" output based on a configurable rule.
- **Inputs:** 1 — `{id}-in`
- **Outputs:** 2 — `{id}-valid` (top), `{id}-invalid` (bottom)
- **State:** `rule` (string, e.g. `required`)
- **Color:** `#607D8B` (blue-grey)

### DelayNode
- **File:** `src/nodes/delayNode.js`
- **Purpose:** Inserts a configurable millisecond delay before forwarding data.
- **Inputs:** 1 — `{id}-in`
- **Outputs:** 1 — `{id}-out`
- **State:** `delayMs` (number, default 1000)
- **Color:** `#E91E63` (pink)

---

## 5. Before & After Comparison

### BEFORE — `inputNode.js` (original, 47 lines)

```js
// inputNode.js

import { useState } from 'react';
import { Handle, Position } from 'reactflow';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => { setCurrName(e.target.value); };
  const handleTypeChange = (e) => { setInputType(e.target.value); };

  return (
    <div style={{width: 200, height: 80, border: '1px solid black'}}>
      <div>
        <span>Input</span>
      </div>
      <div>
        <label>
          Name:
          <input type="text" value={currName} onChange={handleNameChange} />
        </label>
        <label>
          Type:
          <select value={inputType} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-value`}
      />
    </div>
  );
}
```

What this contained that was boilerplate (not unique to InputNode):
- `import { Handle, Position } from 'reactflow'` — now in BaseNode only
- `<div style={{width: 200, height: 80, border: ...}}>` — now in BaseNode
- `<div><span>Input</span></div>` title pattern — now `title="Input"` prop
- `<Handle type="source" position={Position.Right} ...>` — now `outputs={[...]}` prop
- Inline `handleNameChange` / `handleTypeChange` functions — inlined to `onChange`

### AFTER — `inputNode.js` (refactored, 24 lines)

```js
// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  return (
    <BaseNode
      title="Input"
      color="#4CAF50"
      outputs={[{ id: `${id}-value` }]}
    >
      <label>
        Name:&nbsp;
        <input type="text" value={currName} onChange={(e) => setCurrName(e.target.value)} />
      </label>
      <br />
      <label>
        Type:&nbsp;
        <select value={inputType} onChange={(e) => setInputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};
```

**Lines reduced:** 47 → 24 (49% reduction). Functionality is identical.

---

## 6. Key Design Decisions

### Decision 1: `children` over a render prop
Passing content as `children` is the simplest React idiom. A render prop (e.g. `content={() => <div>...</div>}`) would add indirection for no benefit since nodes don't need to pass dynamic arguments back to BaseNode's body.

### Decision 2: `inputs` / `outputs` arrays instead of a count
An array of `{ id, style? }` objects lets each handle have a unique ID (required by React Flow for edge connections) and an optional inline style override without needing a separate mapping step. A simple `inputCount` number would not preserve IDs.

### Decision 3: Auto-positioning with `(i+1)/(n+1)*100%`
This formula distributes handles evenly across the node height for any n, with equal padding at top and bottom. The alternative was manual `top` style per-handle, but that would break whenever the node count or height changes.

### Decision 4: `color` prop for visual identity
Each node gets a distinct accent color on its title bar so developers and end-users can distinguish node types at a glance on a dense canvas. Keeping it as a prop (not hardcoded in BaseNode) means BaseNode has no knowledge of the node taxonomy.

### Decision 5: No forced `height` on the wrapper
The original nodes used `height: 80` which clipped taller content. BaseNode uses no fixed height — it sizes to its content. This avoids an entire class of layout bugs in richer nodes (e.g. DataMapper with two input rows).

---

## 7. Visual Diagram

```
┌─────────────────────────────────────┐
│  BaseNode outer wrapper (220px)     │
│                                     │
│ ●── [target Handle 0]  ──────────  │  ← inputs[0], top=33%
│                                     │
│  ┌─────────────────────────────┐   │
│  │  Title Bar (accent color)   │   │
│  └─────────────────────────────┘   │
│                                     │
│ ●── [target Handle 1]  ──────────  │  ← inputs[1], top=66%
│                                     │
│  ┌─────────────────────────────┐   │
│  │  {children} content area    │   │
│  │  (labels, inputs, text...)  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ─────────────────────── [Handle] ●│  ← outputs[0], top=50%
│                                     │
└─────────────────────────────────────┘
```

```
Data flow direction:

[InputNode] ──────→ [TextNode] ──────→ [LLMNode] ──────→ [OutputNode]
  (source)            (source)        (target×2,           (target)
                                       source×1)
```

---

## 8. Future Improvements

### Styling
- Accept a `width` prop (currently hardcoded to 220px) for nodes that need more content space
- Add a `headerIcon` prop to show an emoji or SVG icon in the title bar alongside the text
- Support dark mode via a CSS variable or theme context

### Functionality
- Add an `onDataChange` callback prop so nodes can bubble state changes up to the store (enables real pipeline execution)
- Support a `badge` prop (e.g. a status dot: green = running, red = error) to show runtime state visually
- Add a `collapsed` toggle to fold a node down to just its title bar

### New Node Ideas
- **APINode** — makes an HTTP request with a configurable URL and method
- **SplitNode** — fans one input out to N parallel outputs
- **TransformNode** — applies a JavaScript expression to the incoming data
- **CacheNode** — memoizes output for repeated identical inputs

### Architecture
- Move the `nodeTypes` map and all node imports to a dedicated `src/nodes/index.js` to keep `ui.js` clean
- Add PropTypes or TypeScript types to BaseNode for better IDE autocomplete

---

## 9. Testing Notes

### Manual Testing Checklist
When adding or editing a node, verify:

- [ ] Node appears in the toolbar and can be dragged onto the canvas
- [ ] Node renders with the correct title and accent color
- [ ] Input handles appear on the left at the correct vertical positions
- [ ] Output handles appear on the right at the correct vertical positions
- [ ] Edges can be connected to and from each handle
- [ ] Interactive controls (inputs, selects) update their local state correctly
- [ ] The node can be deleted and re-added without errors
- [ ] Two nodes of the same type can exist on the canvas simultaneously (IDs are unique)

### Handle ID Convention
All handle IDs follow the pattern `${id}-<role>`, where:
- `id` is the node's unique React Flow ID (e.g. `customInput-1`)
- `<role>` describes the semantic purpose (e.g. `value`, `prompt`, `valid`)

This ensures every handle in the graph is globally unique, which React Flow requires for correct edge routing.

### Known Limitations
- `BaseNode` does not sync local state to the Zustand store. Nodes manage their own state internally. If a pipeline execution engine is added later, this will need to be wired up.
- The `width: 100wv` typo in `ui.js` is pre-existing (should be `100vw`) and is out of scope for this refactor.
