function maximumSaleItems(items: number[][], budget: number): number {
    const n = items.length;
    const freq = new Array<number>(n + 1).fill(0);
    let minPrice = Infinity;

    for (const item of items) {
        freq[item[0]]++;
        if (item[1] < minPrice) {
            minPrice = item[1];
        }
    }

    const divCount = new Array<number>(n + 1).fill(0);
    for (let f = 1; f <= n; f++) {
        if (freq[f] === 0) {
            continue;
        }
        for (let m = f; m <= n; m += f) {
            divCount[f] += freq[m];
        }
    }

    const sortedItems = items.map(item => [item[1], divCount[item[0]] - 1]);
    sortedItems.sort((a, b) => a[0] - b[0]);

    let rem = budget;
    let ans = 0;
    const limit = 2 * minPrice;

    for (const [price, gain] of sortedItems) {
        if (price >= limit) {
            break;
        }
        if (gain <= 0) {
            continue;
        }

        const canBuy = Math.min(gain, Math.floor(rem / price));
        ans += canBuy * 2;
        rem -= canBuy * price;

        if (canBuy < gain) {
            break;
        }
    }

    ans += Math.floor(rem / minPrice);
    return ans;
}
