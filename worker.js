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

const IDENTITY_SUFFIX = '-identity';

function suffixEtag(etag, suffix) {
    const parsed = parseEtag(etag);
    if (!parsed) return null;
    return formatEtag(parsed.weak, `${parsed.opaque}${suffix}`);
}

function parseEtag(token) {
    if (!token) return null;
    let body = token.trim();
    let weak = false;
    if (body.startsWith('W/')) {
        weak = true;
        body = body.slice(2).trim();
    }
    if (!(body.startsWith('"') && body.endsWith('"') && body.length >= 2)) return null;
    return { weak, opaque: body.slice(1, -1) };
}

function formatEtag(weak, opaque) {
    const quoted = `"${opaque}"`;
    return weak ? `W/${quoted}` : quoted;
}

function splitValidators(header) {
    const parts = [];
    let current = '';
    let quoted = false;
    for (const ch of header) {
        if (ch === '"') quoted = !quoted;
        if (ch === ',' && !quoted) {
            if (current.trim()) parts.push(current.trim());
            current = '';
            continue;
        }
        current += ch;
    }
    if (current.trim()) parts.push(current.trim());
    return parts;
}

// Keep only validators for the representation we are about to send, and map
// identity tags back to the stored asset tag. `*` is representation-agnostic.
export function rewriteIfNoneMatch(header, identity) {
    if (!header) return null;
    const parts = splitValidators(header);
    if (parts.length === 1 && parts[0] === '*') return '*';
    const kept = [];
    for (const part of parts) {
        if (part === '*') continue;
        const parsed = parseEtag(part);
        if (!parsed) continue;
        const isIdentity = parsed.opaque.endsWith(IDENTITY_SUFFIX);
        if (identity) {
            if (!isIdentity) continue;
            const base = parsed.opaque.slice(0, -IDENTITY_SUFFIX.length);
            if (!base) continue;
            kept.push(formatEtag(parsed.weak, base));
        } else if (!isIdentity) {
            kept.push(formatEtag(parsed.weak, parsed.opaque));
        }
    }
    return kept.length ? kept.join(', ') : null;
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
    // encodeBody must be manual: with the default "automatic", Workers treats
    // Content-Encoding: gzip as a request to compress the body again.
    if (acceptsGzip(request.headers.get('Accept-Encoding'))) {
        out.set('Content-Encoding', 'gzip');
        if (asset.status === 304 || !asset.body) out.delete('Content-Length');
        return new Response(omitBody ? null : asset.body, {
            status: asset.status,
            headers: out,
            encodeBody: 'manual',
        });
    }

    out.delete('Content-Encoding');
    out.delete('Content-Length');
    const tagged = suffixEtag(out.get('ETag'), IDENTITY_SUFFIX);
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
            const identity = !acceptsGzip(request.headers.get('Accept-Encoding'));
            const validators = rewriteIfNoneMatch(headers.get('If-None-Match'), identity);
            if (validators) headers.set('If-None-Match', validators);
            else headers.delete('If-None-Match');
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
