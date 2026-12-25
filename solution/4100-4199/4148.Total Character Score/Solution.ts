function calculateScore(word: string, chars: string, limits: number[]): number {
    const cnt = new Int32Array(26);
    for (let i = 0; i < word.length; i++) {
        cnt[word.charCodeAt(i) - 97]++;
    }

    let total = 0;
    for (let i = 0; i < chars.length; i++) {
        total += Math.min(limits[i], cnt[chars.charCodeAt(i) - 97]);
    }
    return total;
}
