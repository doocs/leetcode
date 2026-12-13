/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexGreaterPermutation = function (s, target) {
    const cnt = new Array(26).fill(0);
    const n = target.length;
    for (const ch of s) {
        ++cnt[ch.charCodeAt(0) - 97];
    }
    const ans = [];
    for (const ch of target) {
        const code = ch.charCodeAt(0) - 97;
        if (cnt[code] === 0) {
            break;
        }
        --cnt[code];
        ans.push(ch);
    }
    for (let i = ans.length; i >= 0; --i) {
        if (i < n) {
            for (let c = target.charCodeAt(i) - 97 + 1; c < 26; ++c) {
                if (cnt[c] === 0) {
                    continue;
                }
                --cnt[c];
                let rest = '';
                for (let x = 0; x < 26; ++x) {
                    rest += String.fromCharCode(97 + x).repeat(cnt[x]);
                }
                return ans.slice(0, i).join('') + String.fromCharCode(97 + c) + rest;
            }
        }
        if (i > 0) {
            ++cnt[ans[i - 1].charCodeAt(0) - 97];
        }
    }
    return '';
};
