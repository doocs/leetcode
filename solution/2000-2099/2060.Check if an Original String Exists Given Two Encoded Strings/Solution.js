/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function (s1, s2) {
    const n = s1.length,
        m = s2.length;
    const visited = new Uint8Array((n + 1) * (m + 1) * 2001);

    function isDigit(code) {
        return code >= 48 && code <= 57;
    }

    const c1 = new Int32Array(n);
    for (let i = 0; i < n; i++) c1[i] = s1.charCodeAt(i);
    const c2 = new Int32Array(m);
    for (let j = 0; j < m; j++) c2[j] = s2.charCodeAt(j);

    function dfs(i, j, diff) {
        if (i === n && j === m) return diff === 0;
        const idx = (i * (m + 1) + j) * 2001 + (diff + 1000);
        if (visited[idx]) return false;
        visited[idx] = 1;

        if (diff > 0) {
            if (j < m && isDigit(c2[j])) {
                let val = 0;
                for (let k = j; k < Math.min(m, j + 3) && isDigit(c2[k]); ++k) {
                    val = val * 10 + (c2[k] - 48);
                    if (dfs(i, k + 1, diff - val)) return true;
                }
            } else if (j < m && !isDigit(c2[j])) {
                if (dfs(i, j + 1, diff - 1)) return true;
            }
            return false;
        }

        if (diff < 0) {
            if (i < n && isDigit(c1[i])) {
                let val = 0;
                for (let k = i; k < Math.min(n, i + 3) && isDigit(c1[k]); ++k) {
                    val = val * 10 + (c1[k] - 48);
                    if (dfs(k + 1, j, diff + val)) return true;
                }
            } else if (i < n && !isDigit(c1[i])) {
                if (dfs(i + 1, j, diff + 1)) return true;
            }
            return false;
        }

        if (i < n && isDigit(c1[i])) {
            let val = 0;
            for (let k = i; k < Math.min(n, i + 3) && isDigit(c1[k]); ++k) {
                val = val * 10 + (c1[k] - 48);
                if (dfs(k + 1, j, diff + val)) return true;
            }
        }
        if (j < m && isDigit(c2[j])) {
            let val = 0;
            for (let k = j; k < Math.min(m, j + 3) && isDigit(c2[k]); ++k) {
                val = val * 10 + (c2[k] - 48);
                if (dfs(i, k + 1, diff - val)) return true;
            }
        }
        if (i < n && j < m && !isDigit(c1[i]) && !isDigit(c2[j]) && c1[i] === c2[j]) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }

        return false;
    }

    return dfs(0, 0, 0);
};
