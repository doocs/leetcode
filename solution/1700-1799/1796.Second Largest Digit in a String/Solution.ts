function secondHighest(s: string): number {
    let a = -1,
        b = -1;
    for (const c of s) {
        if (c >= '0' && c <= '9') {
            const v = c.charCodeAt(0) - '0'.charCodeAt(0);
            if (v > a) {
                [a, b] = [v, a];
            } else if (v > b && v < a) {
                b = v;
            }
        }
    }
    return b;
}
