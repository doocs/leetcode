function findMirrorException(nums: number[]): number {
    const st = new Set(nums);
    for (const x of nums) {
        let y = 0;
        let t = x;
        while (t > 0) {
            y = y * 10 + (t % 10);
            t = Math.floor(t / 10);
        }
        if (!st.has(y)) {
            return x;
        }
    }
    return -1;
}
