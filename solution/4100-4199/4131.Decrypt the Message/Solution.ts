function decryptMessage(s: string): string {
    return s
        .split(/\s+/)
        .map(w => {
            const i = w.indexOf('#');
            const x = Number(w.slice(i + 1)) % 26;
            return Array.from(w.slice(0, i), c =>
                String.fromCharCode('a'.charCodeAt(0) + ((c.charCodeAt(0) - 97 - x + 26) % 26)),
            ).join('');
        })
        .join(' ');
}
