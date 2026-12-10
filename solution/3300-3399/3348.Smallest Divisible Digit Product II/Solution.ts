function smallestNumber(num: string, t: number): string {
    const P2 = [0, 0, 1, 0, 2, 0, 1, 0, 3, 0];
    const P3 = [0, 0, 0, 1, 0, 0, 1, 0, 0, 2];
    const P5 = [0, 0, 0, 0, 0, 1, 0, 0, 0, 0];
    const P7 = [0, 0, 0, 0, 0, 0, 0, 1, 0, 0];

    let req2 = 0,
        req3 = 0,
        req5 = 0,
        req7 = 0;
    let temp = t;
    while (temp % 2 === 0) {
        req2++;
        temp /= 2;
    }
    while (temp % 3 === 0) {
        req3++;
        temp /= 3;
    }
    while (temp % 5 === 0) {
        req5++;
        temp /= 5;
    }
    while (temp % 7 === 0) {
        req7++;
        temp /= 7;
    }

    if (temp !== 1) {
        return '-1';
    }

    const digitCounts = new Int32Array(10);

    const getDigits = (p2: number, p3: number, p5: number, p7: number): number => {
        let c8 = (p2 / 3) | 0;
        let r2 = p2 % 3;
        let c9 = (p3 / 2) | 0;
        let r3 = p3 % 2;
        let c4 = (r2 / 2) | 0;
        let c2 = r2 % 2;
        let c3 = r3;
        let c6 = 0;

        if (c2 === 1 && c3 === 1) {
            c2 = 0;
            c3 = 0;
            c6 = 1;
        }
        if (c3 === 1 && c4 === 1) {
            c2 = 1;
            c6 = 1;
            c3 = 0;
            c4 = 0;
        }

        digitCounts[2] = c2;
        digitCounts[3] = c3;
        digitCounts[4] = c4;
        digitCounts[5] = p5;
        digitCounts[6] = c6;
        digitCounts[7] = p7;
        digitCounts[8] = c8;
        digitCounts[9] = c9;

        return c2 + c3 + c4 + p5 + c6 + p7 + c8 + c9;
    };

    const buildSuffix = (): string => {
        let res = '';
        for (let d = 2; d <= 9; d++) {
            if (digitCounts[d] > 0) {
                res += String(d).repeat(digitCounts[d]);
            }
        }
        return res;
    };

    const n = num.length;
    let pref2 = 0,
        pref3 = 0,
        pref5 = 0,
        pref7 = 0;
    let firstZero = -1;

    for (let i = 0; i < n; i++) {
        const d = num.charCodeAt(i) - 48;
        if (d === 0 && firstZero === -1) {
            firstZero = i;
        }
        pref2 += P2[d];
        pref3 += P3[d];
        pref5 += P5[d];
        pref7 += P7[d];
    }

    if (firstZero === -1) {
        firstZero = n;
        if (pref2 >= req2 && pref3 >= req3 && pref5 >= req5 && pref7 >= req7) {
            return num;
        }
    }

    for (let i = n - 1; i >= 0; i--) {
        const d = num.charCodeAt(i) - 48;
        pref2 -= P2[d];
        pref3 -= P3[d];
        pref5 -= P5[d];
        pref7 -= P7[d];

        if (i > firstZero) continue;

        const space = n - 1 - i;
        for (let bigger = d + 1; bigger <= 9; bigger++) {
            const rem2 = Math.max(0, req2 - pref2 - P2[bigger]);
            const rem3 = Math.max(0, req3 - pref3 - P3[bigger]);
            const rem5 = Math.max(0, req5 - pref5 - P5[bigger]);
            const rem7 = Math.max(0, req7 - pref7 - P7[bigger]);

            const neededLen = getDigits(rem2, rem3, rem5, rem7);
            if (neededLen <= space) {
                const ones = '1'.repeat(space - neededLen);
                return num.slice(0, i) + bigger + ones + buildSuffix();
            }
        }
    }

    const extLen = getDigits(req2, req3, req5, req7);
    const totalLen = Math.max(n + 1, extLen);
    const ones = '1'.repeat(totalLen - extLen);
    return ones + buildSuffix();
}
