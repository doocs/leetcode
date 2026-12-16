/**
 * @param {string} expression
 * @return {number[]}
 */
var diffWaysToCompute = function (expression) {
    const memo = new Map();
    const dfs = function (exp) {
        if (memo.has(exp)) {
            return memo.get(exp);
        }
        if (exp.length < 3) {
            return [Number(exp)];
        }
        const ans = [];
        for (let i = 0; i < exp.length; ++i) {
            const c = exp[i];
            if (c === '-' || c === '+' || c === '*') {
                const left = dfs(exp.slice(0, i));
                const right = dfs(exp.slice(i + 1));
                for (const a of left) {
                    for (const b of right) {
                        if (c === '-') {
                            ans.push(a - b);
                        } else if (c === '+') {
                            ans.push(a + b);
                        } else {
                            ans.push(a * b);
                        }
                    }
                }
            }
        }
        memo.set(exp, ans);
        return ans;
    };
    return dfs(expression);
};
