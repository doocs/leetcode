function canRemoveAll(types: number[], colors: number[], groupSize: number[]): boolean {
    const n = types.length;
    const stT = new Int32Array(n);
    const stC = new Int32Array(n);
    const stCnt = new Int32Array(n);
    let top = -1;

    for (let i = 0; i < n; i++) {
        const t = types[i];
        if (groupSize[t] === 1) continue;
        const c = colors[i];

        if (top >= 0 && stT[top] === t && stC[top] === c) {
            if (++stCnt[top] === groupSize[t]) {
                top--;
            }
        } else {
            top++;
            stT[top] = t;
            stC[top] = c;
            stCnt[top] = 1;
        }
    }

    return top === -1;
}
