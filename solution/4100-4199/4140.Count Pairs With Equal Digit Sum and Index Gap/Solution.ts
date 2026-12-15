function countPairs(nums: number[], d: number): number {
    let ans = 0;
    const g = new Map<number, number[]>();
    for (let i = 0; i < nums.length; i++) {
        let x = nums[i];
        let y = 0;
        while (x > 0) {
            y += x % 10;
            x = Math.floor(x / 10);
        }
        let list = g.get(y);
        if (!list) {
            list = [];
            g.set(y, list);
        }
        list.push(i);
        const j = _.sortedIndex(list, i - d + 1);
        ans += j;
    }
    return ans;
}
