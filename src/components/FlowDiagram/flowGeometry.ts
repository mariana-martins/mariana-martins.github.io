/** Nodes area height in px, at lg; matches `lg:h-80` on the stages */
export const FLOW_HEIGHT = 320;
/** Matches `lg:w-10` on the connector */
export const CONNECTOR_WIDTH = 40;
/** Matches `gap-3` between nodes */
const NODE_GAP = 12;

/** The vertical centre of a node among `count` equal rows */
export function nodeCentre(index: number, count: number): number {
  const row = (FLOW_HEIGHT - NODE_GAP * (count - 1)) / count;
  return index * (row + NODE_GAP) + row / 2;
}

export function connectorPath(fromY: number, toY: number): string {
  const middle = CONNECTOR_WIDTH / 2;
  return `M0 ${fromY}C${middle} ${fromY} ${middle} ${toY} ${CONNECTOR_WIDTH} ${toY}`;
}
