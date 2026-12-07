function minimumBuckets(hamsters: string): number {
    const n = hamsters.length;
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        if (hamsters[i] === 'H') {
            if (i + 1 < n && hamsters[i + 1] === '.') {
                ++ans;
                i += 2;
            } else if (i - 1 >= 0 && hamsters[i - 1] === '.') {
                ++ans;
            } else {
                return -1;
            }
        }
    }
    return ans;
}
