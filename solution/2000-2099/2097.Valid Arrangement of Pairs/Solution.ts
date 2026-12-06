function validArrangement(pairs: number[][]): number[][] {
    const g = new Map<number, number[]>();
    const indeg = new Map<number, number>();

    for (const [u, v] of pairs) {
        if (!g.has(u)) {
            g.set(u, []);
        }
        g.get(u)!.push(v);
        indeg.set(v, (indeg.get(v) || 0) + 1);
    }

    let start = pairs[0][0];
    for (const [u, vs] of g) {
        if (vs.length === (indeg.get(u) || 0) + 1) {
            start = u;
            break;
        }
    }

    const ans: number[][] = [];
    const dfs = (u: number): void => {
        const vs = g.get(u);
        while (vs && vs.length > 0) {
            const v = vs.pop()!;
            dfs(v);
            ans.push([u, v]);
        }
    };

    dfs(start);
    ans.reverse();
    return ans;
}
