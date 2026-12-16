// Shortest epistemic path (Bible Vol.04/07 — Bridge-Finder) — BFS แบบ undirected
// บน graph.json ที่คอมไพล์ตอน build: เร็วระดับมิลลิวินาที ไม่ต้องใช้เซิร์ฟเวอร์

export interface GraphEdgeRef {
  readonly from: string;
  readonly to: string;
}

export function findShortestPath(
  edges: readonly GraphEdgeRef[],
  from: string,
  to: string,
): string[] | null {
  if (from === to) return [from];
  const adj = new Map<string, string[]>();
  for (const e of edges) {
    const a = adj.get(e.from) ?? [];
    a.push(e.to);
    adj.set(e.from, a);
    const b = adj.get(e.to) ?? [];
    b.push(e.from);
    adj.set(e.to, b);
  }
  const prev = new Map<string, string | null>();
  const queue: string[] = [from];
  prev.set(from, null);
  while (queue.length > 0) {
    const cur = queue.shift() as string;
    for (const next of adj.get(cur) ?? []) {
      if (prev.has(next)) continue;
      prev.set(next, cur);
      if (next === to) {
        const path: string[] = [to];
        let node: string | null = cur;
        while (node !== null) {
          path.unshift(node);
          node = prev.get(node) ?? null;
        }
        return path;
      }
      queue.push(next);
    }
  }
  return null;
}
