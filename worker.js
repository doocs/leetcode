function acceptsGzip(header) {
    if (!header) return false;
    let gzip = null;
    let star = null;
    for (const part of header.split(',')) {
        const [rawToken, ...params] = part.split(';');
        const token = rawToken.trim().toLowerCase();
        if (!token) continue;
        let q = 1;
        for (const param of params) {
            const eq = param.indexOf('=');
            if (eq === -1) continue;
            const key = param.slice(0, eq).trim().toLowerCase();
            if (key !== 'q') continue;
            const n = Number(param.slice(eq + 1).trim());
            q = Number.isFinite(n) ? n : 0;
        }
        if (token === 'gzip') gzip = q;
        else if (token === '*') star = q;
    }
    if (gzip !== null) return gzip > 0;
    return star !== null && star > 0;
}

function suffixEtag(etag, suffix) {
    if (!etag) return null;
    const weak = etag.startsWith('W/');
    const token = (weak ? etag.slice(2) : etag).trim();
    if (!(token.startsWith('"') && token.endsWith('"') && token.length >= 2)) {
        return null;
    }
    const next = `"${token.slice(1, -1)}${suffix}"`;
    return weak ? `W/${next}` : next;
}

export function searchIndexResponse(request, asset) {
    if (asset.status !== 304 && !asset.ok) return null;
    const out = new Headers(asset.headers);
    out.set('Content-Type', 'application/json; charset=utf-8');
    out.set('Cache-Control', 'public, max-age=3600');
    out.set('Vary', 'Accept-Encoding');

    const omitBody = asset.status === 304 || request.method === 'HEAD' || !asset.body;
    if (omitBody && asset.body) asset.body.cancel();
    // Clients that accept gzip decode it themselves. Inflating the index here
    // only adds worker CPU and sends the ~56 MB body instead of the ~9 MB file.
    if (acceptsGzip(request.headers.get('Accept-Encoding'))) {
        out.set('Content-Encoding', 'gzip');
        if (asset.status === 304 || !asset.body) out.delete('Content-Length');
        return new Response(omitBody ? null : asset.body, {
            status: asset.status,
            headers: out,
        });
    }

    out.delete('Content-Encoding');
    out.delete('Content-Length');
    const tagged = suffixEtag(out.get('ETag'), '-identity');
    if (tagged) out.set('ETag', tagged);
    const body = omitBody ? null : asset.body.pipeThrough(new DecompressionStream('gzip'));
    return new Response(body, {
        status: asset.status,
        headers: out,
    });
}

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.pathname.endsWith('/search/search_index.json')) {
            const headers = new Headers(request.headers);
            headers.delete('Accept-Encoding');
            const asset = await env.ASSETS.fetch(
                new Request(new URL(`${url.pathname}.gz`, url.origin), {
                    method: request.method,
                    headers,
                }),
            );
            const prepared = searchIndexResponse(request, asset);
            if (prepared) return prepared;
        }
        return env.ASSETS.fetch(request);
    },
};
