/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
    const n = s.length;
    const cnt = new Int32Array(26);

    for (let i = 0; i < n; i++) {
        cnt[s.charCodeAt(i) - 97]++;
    }

    let p = 0;
    while (p < n) {
        const c = target.charCodeAt(p) - 97;
        if (cnt[c] === 0) break;
        cnt[c]--;
        p++;
    }

    for (let i = p; i >= 0; i--) {
        if (i < n) {
            const t = target.charCodeAt(i) - 97;
            let pick = -1;
            for (let c = t + 1; c < 26; c++) {
                if (cnt[c] > 0) {
                    pick = c;
                    break;
                }
            }

            if (pick !== -1) {
                const ans = new Uint8Array(n);
                for (let j = 0; j < i; j++) {
                    ans[j] = target.charCodeAt(j);
                }
                ans[i] = 97 + pick;
                cnt[pick]--;

                let idx = i + 1;
                for (let c = 0; c < 26; c++) {
                    const count = cnt[c];
                    const code = 97 + c;
                    for (let k = 0; k < count; k++) {
                        ans[idx++] = code;
                    }
                }
                return String.fromCharCode(...ans);
            }
        }

        if (i > 0) {
            cnt[target.charCodeAt(i - 1) - 97]++;
        }
    }

    return '';
};
