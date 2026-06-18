from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# Models ────────────────────────────────────────────────────────────────────

class Pipeline(BaseModel):
    nodes: list[Any]
    edges: list[Any]


# DAG detection (DFS with white/grey/black coloring) ────────────────────────

def _build_adjacency(nodes: list[Any], edges: list[Any]) -> dict[str, list[str]]:
    adj: dict[str, list[str]] = {n["id"]: [] for n in nodes}
    for e in edges:
        src, tgt = e.get("source"), e.get("target")
        if src in adj:
            adj[src].append(tgt)
    return adj


def _has_cycle(adj: dict[str, list[str]]) -> bool:
    """Return True if a directed cycle exists (DFS back-edge detection)."""
    # 0 = unvisited, 1 = in current path, 2 = fully processed
    state: dict[str, int] = {node: 0 for node in adj}

    def dfs(node: str) -> bool:
        state[node] = 1
        for neighbor in adj.get(node, []):
            if neighbor not in state:
                continue
            if state[neighbor] == 1:       # back edge → cycle
                return True
            if state[neighbor] == 0 and dfs(neighbor):
                return True
        state[node] = 2
        return False

    return any(dfs(n) for n in state if state[n] == 0)


# Routes ────────────────────────────────────────────────────────────────────

@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    adj = _build_adjacency(pipeline.nodes, pipeline.edges)
    return {
        "num_nodes": len(pipeline.nodes),
        "num_edges": len(pipeline.edges),
        "is_dag":    not _has_cycle(adj),
    }
