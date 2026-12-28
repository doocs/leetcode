function countNumbers(l: string, r: string, b: number): number {
    const MOD = 1_000_000_007;

    const C: Int32Array[] = Array.from({ length: 405 }, () => new Int32Array(12));
    for (let i = 0; i <= 400; i++) {
        C[i][0] = 1;
        const limit = Math.min(i, 11);
        for (let j = 1; j <= limit; j++) {
            C[i][j] = (C[i - 1][j - 1] + C[i - 1][j]) % MOD;
        }
    }

    function toBaseB(s: string): number[] {
        let val = BigInt(s);
        const bigB = BigInt(b);
        const res: number[] = [];
        while (val > 0n) {
            res.push(Number(val % bigB));
            val /= bigB;
        }
        res.reverse();
        return res;
    }

    function countValidUpTo(X: number[]): number {
        const m = X.length;
        let ans = 0;

        for (let L = 1; L < m; L++) {
            for (let d = 1; d < b; d++) {
                const rem = L - 1;
                const k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
        }

        for (let i = 0; i < m; i++) {
            const low = i === 0 ? 1 : X[i - 1];
            const high = X[i] - 1;
            for (let d = low; d <= high; d++) {
                const rem = m - 1 - i;
                const k = b - d;
                ans = (ans + C[rem + k - 1][k - 1]) % MOD;
            }
            if (i > 0 && X[i] < X[i - 1]) {
                break;
            }
            if (i === m - 1) {
                ans = (ans + 1) % MOD;
            }
        }

        return ans;
    }

    function isValid(X: number[]): boolean {
        for (let i = 1; i < X.length; i++) {
            if (X[i] < X[i - 1]) return false;
        }
        return true;
    }

    const dl = toBaseB(l);
    const dr = toBaseB(r);

    const right = countValidUpTo(dr);
    const left = countValidUpTo(dl);
    const validL = isValid(dl) ? 1 : 0;

    return (right - left + validL + MOD) % MOD;
}
