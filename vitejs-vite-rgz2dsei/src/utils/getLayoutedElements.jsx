import dagre from 'dagre';

const nodeWidth = 350;
const nodeHeight = 140;

const layoutGraph = new dagre.graphlib.Graph();
layoutGraph.setDefaultEdgeLabel(() => ({}));

export function getLayoutedElements(nodes, edges, direction = 'LR') {
  const isHorizontal = direction === 'LR';
  layoutGraph.setGraph({ rankdir: direction });

  nodes.forEach((node) => {
    layoutGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    layoutGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(layoutGraph);

  const layoutedNodes = nodes.map((node) => {
    const { x, y } = layoutGraph.node(node.id);
    return {
      ...node,
      position: { x, y },
      sourcePosition: isHorizontal ? 'right' : 'bottom',
      targetPosition: isHorizontal ? 'left' : 'top',
    };
  });

  return { nodes: layoutedNodes, edges };
}
