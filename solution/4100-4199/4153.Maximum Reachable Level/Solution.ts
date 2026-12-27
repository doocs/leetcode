function maxLevel(x: number, fastRate: number, slowRate: number, t: number): number {
    while (x < 100) {
        const need = x < 70 ? fastRate : slowRate;
        if (t < need) {
            break;
        }
        t -= need;
        x++;
    }
    return x;
}
