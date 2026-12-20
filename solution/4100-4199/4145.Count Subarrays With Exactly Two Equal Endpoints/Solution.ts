function countSubarrays(nums: number[]): number {
    const st = new Set<number>();
    let ans = 0;
    for (const x of nums) {
        if (st.has(x)) {
            ans++;
        } else {
            st.add(x);
        }
    }
    return ans;
}
