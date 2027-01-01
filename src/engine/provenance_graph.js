/**
 * Cross-port provenance ledger for forged Counter-Writs.
 */

export const FORMALISM_PORT_ID = "port_formalism";
export const SALT_REGISTRY_PORT_ID = "salt_registry";
export const CROSS_CHECK_TENSION = 12;

export function createProvenanceGraph() {
  return {
    nodes: [],
    edges: [],
    nextNodeId: 1,
  };
}

export function recordWritPresentation(graph, {
  writId,
  stampId,
  originPort,
  playedAtPort,
}) {
  if (!graph || !playedAtPort) return null;

  const node = {
    id: `PROV-${String(graph.nextNodeId++).padStart(3, "0")}`,
    type: "writ-presentation",
    writId,
    stampId,
    originPort: originPort || "open_sea",
    playedAtPort,
    crossChecked: false,
  };
  graph.nodes.push(node);
  graph.edges.push({
    from: `port:${node.originPort}`,
    to: node.id,
    type: "issued-from",
  });
  graph.edges.push({
    from: node.id,
    to: `port:${playedAtPort}`,
    type: "presented-at",
  });
  return node;
}

export function crossCheckManifest(graph, portId) {
  if (!graph || portId !== SALT_REGISTRY_PORT_ID) return [];

  const contradictions = [];
  for (const presentation of graph.nodes) {
    if (
      presentation.type !== "writ-presentation" ||
      presentation.crossChecked ||
      presentation.playedAtPort !== FORMALISM_PORT_ID
    ) {
      continue;
    }

    presentation.crossChecked = true;
    const check = {
      id: `PROV-${String(graph.nextNodeId++).padStart(3, "0")}`,
      type: "manifest-cross-check",
      portId,
      writId: presentation.writId,
    };
    graph.nodes.push(check);
    graph.edges.push({
      from: presentation.id,
      to: check.id,
      type: "cross-port-ledger-contradiction",
    });
    contradictions.push({ presentation, check });
  }
  return contradictions;
}
