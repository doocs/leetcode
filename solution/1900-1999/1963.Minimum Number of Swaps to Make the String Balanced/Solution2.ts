function minSwaps(s: string): number {
    let unmatched = 0;
    for (let i = 0, n = s.length; i < n; ++i) {
        // '[' = 91
        if (s.charCodeAt(i) === 91) {
            ++unmatched;
        } else if (unmatched > 0) {
            --unmatched;
        }
    }
    return (unmatched + 1) >> 1;
}
