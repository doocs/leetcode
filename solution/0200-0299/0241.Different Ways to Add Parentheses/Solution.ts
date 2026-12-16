function diffWaysToCompute(expression: string): number[] {
    const memo = new Map<string, number[]>();
    const dfs = (exp: string): number[] => {
        if (memo.has(exp)) {
            return memo.get(exp);
        }
        if (exp.length < 3) {
            return [Number(exp)];
        }
        const ans: number[] = [];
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
}
