const MOD = 1_000_000_007n;

function countValidStrings(n: number, k: number): number {
    return Number((pow(26n, k) * pow(25n, n - k)) % MOD);
}

function pow(x: bigint, n: number): bigint {
    let res = 1n;
    while (n > 0) {
        if (n & 1) {
            res = (res * x) % MOD;
        }
        x = (x * x) % MOD;
        n >>= 1;
    }
    return res;
}
