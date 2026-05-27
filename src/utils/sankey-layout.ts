// src/utils/sankey-layout.ts
// Pure TypeScript — no framework deps, safe to import in Astro frontmatter.

export const NODE_COUNT = 8;

export const NODE_COLORS = [
  "#7c3aed", // 0  entry
  "#d85a30", // 1  ES/SH
  "#ba7517", // 2  TH
  "#185fa5", // 3  RRH
  "#0f6e56", // 4  PSH
  "#639922", // 5  permanent exit
  "#a32d2d", // 6  returns
  "#888780", // 7  other exit
] as const;

export const NODE_NAMES = [
  "Youth enter system",
  "Emergency shelter",
  "Transitional housing",
  "Rapid rehousing",
  "Perm. supportive housing",
  "Permanent exit",
  "Returns",
  "Other exit",
] as const;

// Which column (0–3) each node belongs to.
// Column 0 = entry, 1 = crisis programs, 2 = housing programs, 3 = outcomes
export const NODE_LAYERS = [0, 1, 1, 2, 2, 3, 3, 3] as const;

export interface RawLink {
  source: number; // node index 0–7
  target: number;
  value: number;  // HH flow volume
}

export interface LayoutNode {
  index: number;
  layer: number;
  value: number;  // total flow through this node
  x: number;      // left edge in plot-space
  y: number;      // top edge in plot-space
  height: number;
  color: string;
  name: string;
}

export interface LayoutLink {
  source: number;
  target: number;
  value: number;
  width: number;   // vertical thickness
  sourceY: number; // top of this band at source bar
  targetY: number; // top of this band at target bar
  path: string;    // SVG cubic bezier path
  color: string;   // source node color
}

export interface SankeyLayoutResult {
  nodes: LayoutNode[];
  links: LayoutLink[];
  // Dimensions — pass these to the SVG viewBox and <g transform>
  viewWidth: number;
  viewHeight: number;
  padLeft: number;
  padTop: number;
  plotWidth: number;
  plotHeight: number;
  nodeWidth: number;
}

export interface SankeyLayoutOptions {
  viewWidth?: number;
  padLeft?: number;
  padRight?: number;  // space reserved for outcome labels on the right
  padTop?: number;    // space reserved for program node labels above
  padBottom?: number;
  nodeWidth?: number;
  nodePad?: number;   // vertical gap between nodes in the same column
  plotHeight?: number;
}

export function computeSankeyLayout(
  rawLinks: RawLink[],
  opts: SankeyLayoutOptions = {}
): SankeyLayoutResult {
  const {
    viewWidth  = 680,
    padLeft    = 10,
    padRight   = 200,
    padTop     = 54,
    padBottom  = 32,
    nodeWidth  = 14,
    nodePad    = 14,
    plotHeight = 340,
  } = opts;

  const plotWidth  = viewWidth - padLeft - padRight;
  const viewHeight = plotHeight + padTop + padBottom;

  // Column x positions in plot-space
  const colX = [
    0,
    plotWidth * 0.29,
    plotWidth * 0.58,
    plotWidth - nodeWidth,
  ];

  // --- Build nodes ---
  const nodes: LayoutNode[] = NODE_NAMES.map((name, i) => ({
    index:  i,
    layer:  NODE_LAYERS[i],
    value:  0,
    x:      colX[NODE_LAYERS[i]],
    y:      0,
    height: 0,
    color:  NODE_COLORS[i],
    name,
  }));

  rawLinks.forEach((l) => {
    nodes[l.source].value += l.value;
    nodes[l.target].value += l.value;
  });

  // --- Y positions (per column) ---
  for (let col = 0; col <= 3; col++) {
    const active = nodes.filter((n) => n.layer === col && n.value > 0);
    if (!active.length) continue;

    const totalV  = active.reduce((s, n) => s + n.value, 0);
    const available = plotHeight - nodePad * (active.length - 1);

    let cy = 0;
    active.forEach((n) => {
      n.height = Math.max((n.value / totalV) * available, 4);
      n.y = cy;
      cy += n.height + nodePad;
    });
  }

  // --- Link band positions (two-pass) ---
  // Use WeakMap with the raw link objects as keys so we don't mutate them.
  const lw  = new Map<RawLink, number>();
  const lsy = new Map<RawLink, number>();
  const lty = new Map<RawLink, number>();

  // Pass 1 — source y offsets, sorted by target y (top → bottom)
  for (let i = 0; i < NODE_COUNT; i++) {
    const sn = nodes[i];
    if (!sn.value) continue;
    const outs = rawLinks
      .filter((l) => l.source === i)
      .sort((a, b) => {
        const dy = nodes[a.target].y - nodes[b.target].y;
        return dy !== 0 ? dy : a.target - b.target;
      });
    let off = 0;
    outs.forEach((l) => {
      const w = (l.value * sn.height) / Math.max(sn.value, 1);
      lw.set(l, w);
      lsy.set(l, sn.y + off);
      off += w;
    });
  }

  // Pass 2 — target y offsets, sorted by source y (top → bottom)
  for (let i = 0; i < NODE_COUNT; i++) {
    const tn = nodes[i];
    if (!tn.value) continue;
    const ins = rawLinks
      .filter((l) => l.target === i)
      .sort((a, b) => {
        const dy = nodes[a.source].y - nodes[b.source].y;
        return dy !== 0 ? dy : a.source - b.source;
      });
    let off = 0;
    ins.forEach((l) => {
      lty.set(l, tn.y + off);
      off += lw.get(l) ?? 0;
    });
  }

  // --- Build LayoutLinks ---
  const links: LayoutLink[] = rawLinks.map((l) => {
    const sn  = nodes[l.source];
    const tn  = nodes[l.target];
    const w   = lw.get(l)  ?? 0;
    const sy  = lsy.get(l) ?? sn.y;
    const ty  = lty.get(l) ?? tn.y;
    const x0  = sn.x + nodeWidth;
    const x1  = tn.x;
    const cx  = (x0 + x1) / 2;

    // Cubic bezier band: top edge then bottom edge
    const path = [
      `M${x0} ${sy}`,
      `C${cx} ${sy} ${cx} ${ty} ${x1} ${ty}`,
      `L${x1} ${ty + w}`,
      `C${cx} ${ty + w} ${cx} ${sy + w} ${x0} ${sy + w}`,
      "Z",
    ].join(" ");

    return {
      source:  l.source,
      target:  l.target,
      value:   l.value,
      width:   w,
      sourceY: sy,
      targetY: ty,
      path,
      color: sn.color,
    };
  });

  return {
    nodes,
    links,
    viewWidth,
    viewHeight,
    padLeft,
    padTop,
    plotWidth,
    plotHeight,
    nodeWidth,
  };
}
