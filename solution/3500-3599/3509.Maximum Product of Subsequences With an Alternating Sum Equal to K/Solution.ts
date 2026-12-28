function maxProduct(nums: number[], k: number, limit: number): number {
    let totalSum = 0;
    let hasZero = false;
    for (let i = 0; i < nums.length; i++) {
        totalSum += nums[i];
        if (nums[i] === 0) hasZero = true;
    }
    if (Math.abs(k) > totalSum) return -1;

    const OFFSET = 1800;

    function maxPosProduct(): number {
        const mask0: bigint[] = new Array(limit + 1).fill(0n);
        const mask1: bigint[] = new Array(limit + 1).fill(0n);
        const isActive = new Uint8Array(limit + 1);
        const activeProducts: number[] = [];

        for (let i = 0; i < nums.length; i++) {
            const x = nums[i];
            if (x === 0) continue;

            const bigX = BigInt(x);
            const toAdd0 = new Map<number, bigint>();
            const toAdd1 = new Map<number, bigint>();

            if (x <= limit) {
                toAdd1.set(x, 1n << BigInt(OFFSET + x));
            }

            for (let j = 0; j < activeProducts.length; j++) {
                const p = activeProducts[j];
                const np = p * x;
                if (np <= limit) {
                    const s1 = mask0[p] << bigX;
                    const s0 = mask1[p] >> bigX;
                    if (s1 !== 0n) {
                        toAdd1.set(np, (toAdd1.get(np) || 0n) | s1);
                    }
                    if (s0 !== 0n) {
                        toAdd0.set(np, (toAdd0.get(np) || 0n) | s0);
                    }
                }
            }

            const touched = new Set<number>([...toAdd0.keys(), ...toAdd1.keys()]);
            for (const np of touched) {
                if (toAdd0.has(np)) mask0[np] |= toAdd0.get(np)!;
                if (toAdd1.has(np)) mask1[np] |= toAdd1.get(np)!;
                if (!isActive[np]) {
                    isActive[np] = 1;
                    activeProducts.push(np);
                }
            }
        }

        const targetBit = BigInt(OFFSET + k);
        for (let p = limit; p >= 1; p--) {
            if (isActive[p]) {
                if (
                    ((mask0[p] >> targetBit) & 1n) === 1n ||
                    ((mask1[p] >> targetBit) & 1n) === 1n
                ) {
                    return p;
                }
            }
        }
        return -1;
    }

    function canMakeZero(): boolean {
        let no0 = 0n,
            no1 = 0n,
            has0 = 0n,
            has1 = 0n;

        for (let i = 0; i < nums.length; i++) {
            const x = nums[i];
            if (x === 0) {
                const newHas0 = has0 | has1 | no1;
                const newHas1 = has1 | has0 | no0 | (1n << BigInt(OFFSET));
                has0 = newHas0;
                has1 = newHas1;
            } else {
                const bigX = BigInt(x);
                const addNo0 = no1 >> bigX;
                const addNo1 = (no0 << bigX) | (1n << BigInt(OFFSET + x));

                const addHas0 = has1 >> bigX;
                const addHas1 = has0 << bigX;

                no0 |= addNo0;
                no1 |= addNo1;
                has0 |= addHas0;
                has1 |= addHas1;
            }
        }

        const targetBit = BigInt(OFFSET + k);
        return ((has0 >> targetBit) & 1n) === 1n || ((has1 >> targetBit) & 1n) === 1n;
    }

    const posAns = maxPosProduct();
    if (posAns !== -1) return posAns;

    if (hasZero && canMakeZero()) {
        return 0;
    }

    return -1;
}
