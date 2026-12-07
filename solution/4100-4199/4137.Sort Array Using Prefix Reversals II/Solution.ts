function sortArray(nums: number[], pre: number[], cost: number[]): number {
    const n = nums.length;
    const start = nums.join(',');
    const target = Array.from({ length: n }, (_, i) => i).join(',');

    const dist = new Map([[start, 0]]);
    const pq = new PriorityQueue<[number, string]>((a, b) => a[0] - b[0]);
    pq.enqueue([0, start]);

    while (!pq.isEmpty()) {
        const [d, x] = pq.dequeue();

        if (d > dist.get(x)!) {
            continue;
        }
        if (x === target) {
            return d;
        }

        const a = x.split(',').map(Number);

        for (const [i, k] of pre.entries()) {
            const y = [...a.slice(0, k).reverse(), ...a.slice(k)].join(',');
            const nd = d + cost[i];

            if (nd < (dist.get(y) ?? Infinity)) {
                dist.set(y, nd);
                pq.enqueue([nd, y]);
            }
        }
    }

    return -1;
}
