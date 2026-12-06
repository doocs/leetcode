function candyDistribution(numAdults: number, numChildren: number): number {
    return (
        5 *
            Math.min(
                Math.floor((numChildren + 8) / 8),
                Math.floor((numAdults + numChildren + 12) / 12),
            ) -
        5
    );
}
