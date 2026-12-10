function smallestPalindrome(s: string, k: number): string {
    const limit = 1000001;

    const countPermutations = (counts: number[]): number => {
        let remaining = 0;
        for (const c of counts) {
            remaining += c;
        }
        let perms = 1;
        for (const count of counts) {
            if (count === 0) {
                continue;
            }
            const selected = Math.min(count, remaining - count);
            let combos = 1;
            for (let step = 1; step <= selected; ++step) {
                combos = Math.floor((combos * (remaining - step + 1)) / step);
                if (combos >= limit) {
                    combos = limit;
                    break;
                }
            }
            perms *= combos;
            if (perms >= limit) {
                return limit;
            }
            remaining -= count;
        }
        return perms;
    };

    const freq = new Array(26).fill(0);
    const n = s.length;
    for (let i = 0; i < n; ++i) {
        ++freq[s.charCodeAt(i) - 'a'.charCodeAt(0)];
    }
    let odd = 0;
    let mid = 26;
    for (let i = 0; i < 26; ++i) {
        if (freq[i] & 1) {
            ++odd;
            mid = i;
        }
    }
    if (odd > 1) {
        return '';
    }
    const half = new Array<number>(26);
    let halfLen = 0;
    for (let i = 0; i < 26; ++i) {
        half[i] = Math.floor(freq[i] / 2);
        halfLen += half[i];
    }
    if (k > countPermutations(half)) {
        return '';
    }
    const pal = new Array<string>(n);
    let rank = k;
    let pos = 0;
    for (let t = 0; t < halfLen; ++t) {
        for (let i = 0; i < 26; ++i) {
            if (half[i] === 0) {
                continue;
            }
            --half[i];
            const suffix = countPermutations(half);
            if (suffix >= rank) {
                pal[pos++] = String.fromCharCode('a'.charCodeAt(0) + i);
                break;
            }
            rank -= suffix;
            ++half[i];
        }
    }
    if (mid < 26) {
        pal[halfLen] = String.fromCharCode('a'.charCodeAt(0) + mid);
    }
    for (let i = 0; i < halfLen; ++i) {
        pal[n - 1 - i] = pal[i];
    }
    return pal.join('');
}
