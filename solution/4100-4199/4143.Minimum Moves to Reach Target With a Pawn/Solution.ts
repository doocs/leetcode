function minMoves(start: number[], target: number[]): number {
    const sr = start[0];
    const sc = start[1];
    const tr = target[0];
    const tc = target[1];
    if (sc === tc && tr >= sr) {
        const d = tr - sr;
        return d - (sr === 2 && d >= 2 ? 1 : 0);
    }
    let moves = 8 - sr;
    if (sr === 2) {
        --moves;
    }
    const dr = Math.abs(8 - tr);
    const dc = Math.abs(sc - tc);
    if (dr === 0 && dc === 0) {
        return moves;
    }
    if (dr === 0 || dc === 0 || dr === dc || (dr === 1 && dc === 2) || (dr === 2 && dc === 1)) {
        return moves + 1;
    }
    return moves + 2;
}
