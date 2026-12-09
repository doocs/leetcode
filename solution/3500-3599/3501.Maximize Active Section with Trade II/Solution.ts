function maxActiveSectionsAfterTrade(s: string, queries: number[][]): number[] {
    const n = s.length;
    let active = 0;
    for (let i = 0; i < n; ++i) {
        if (s[i] === '1') {
            active++;
        }
    }
    if (s.indexOf('0') < 0) {
        return Array(queries.length).fill(active);
    }

    const zeros: number[][] = [];
    const idx: number[] = Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        if (s[i] === '0') {
            if (i > 0 && s[i - 1] === '0') {
                zeros[zeros.length - 1][1]++;
            } else {
                zeros.push([i, 1]);
            }
        }
        idx[i] = zeros.length - 1;
    }

    const m = zeros.length - 1;
    let K = 0;
    for (let x = m; x > 0; x >>= 1) {
        K++;
    }
    const rows = Math.max(K, 1);
    const cols = Math.max(m, 0);
    const st: number[][] = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let i = 0; i < m; ++i) {
        st[0][i] = zeros[i][1] + zeros[i + 1][1];
    }
    for (let k = 1; k < K; ++k) {
        for (let i = 0; i + (1 << k) <= m; ++i) {
            st[k][i] = Math.max(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
        }
    }
    const query = (l: number, r: number): number => {
        if (l > r || m <= 0) {
            return 0;
        }
        let k = 0;
        for (let x = r - l + 1; x > 1; x >>= 1) {
            k++;
        }
        return Math.max(st[k][l], st[k][r - (1 << k) + 1]);
    };

    const ans: number[] = [];
    for (const q of queries) {
        const L = q[0];
        const R = q[1];
        const iL = idx[L];
        const iR = idx[R];
        let cntL = -1;
        let cntR = -1;
        if (iL >= 0) {
            cntL = zeros[iL][1] - (L - zeros[iL][0]);
        }
        if (iR >= 0) {
            cntR = R - zeros[iR][0] + 1;
        }
        const start = iL + 1;
        let end = iR;
        if (s[R] === '0') {
            end--;
        }
        let best = active;
        if (start < end) {
            best = Math.max(best, active + query(start, end - 1));
        }
        if (s[L] === '0' && s[R] === '0' && iL + 1 === iR) {
            best = Math.max(best, active + cntL + cntR);
        }
        const add = s[R] === '1' ? 1 : 0;
        if (s[L] === '0' && iL + 1 < iR + add) {
            best = Math.max(best, active + cntL + zeros[iL + 1][1]);
        }
        if (s[R] === '0' && iL < iR - 1) {
            best = Math.max(best, active + cntR + zeros[iR - 1][1]);
        }
        ans.push(best);
    }
    return ans;
}
