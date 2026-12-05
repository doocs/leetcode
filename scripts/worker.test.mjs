import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';

const src = readFileSync(new URL('../worker.js', import.meta.url), 'utf8');
const dest = join(tmpdir(), 'leetcode-worker.mjs');
writeFileSync(dest, src);
const worker = await import(pathToFileURL(dest).href);

const payload = JSON.stringify({ docs: [{ title: '两数之和', text: 'x'.repeat(1000) }] });
const gzipped = gzipSync(Buffer.from(payload));

function asset(status, { etag = '"abc"', body = gzipped } = {}) {
    const headers = { ETag: etag, 'Content-Length': String(body?.length ?? 0) };
    return new Response(status === 304 ? null : body, { status, headers });
}

function indexRequest(encoding, method = 'GET') {
    const headers = encoding == null ? {} : { 'Accept-Encoding': encoding };
    return new Request('https://leetcode.doocs.org/search/search_index.json', {
        method,
        headers,
    });
}

const gzipRes = worker.searchIndexResponse(indexRequest('gzip, deflate, br'), asset(200));
assert.equal(gzipRes.headers.get('Content-Encoding'), 'gzip');
assert.equal(gzipRes.headers.get('Content-Type'), 'application/json; charset=utf-8');
assert.equal(gzipRes.headers.get('Vary'), 'Accept-Encoding');
assert.equal(gzipRes.headers.get('ETag'), '"abc"');
assert.equal(gzipRes.headers.get('Content-Length'), String(gzipped.length));
assert.equal(gunzipSync(Buffer.from(await gzipRes.arrayBuffer())).toString(), payload);

const identity = worker.searchIndexResponse(indexRequest('identity'), asset(200));
assert.equal(identity.headers.get('Content-Encoding'), null);
assert.equal(identity.headers.get('Content-Length'), null);
assert.equal(identity.headers.get('ETag'), '"abc-identity"');
assert.equal(await identity.text(), payload);

const rejected = worker.searchIndexResponse(indexRequest('gzip;q=0, br'), asset(200));
assert.equal(rejected.headers.get('Content-Encoding'), null);
assert.equal(await rejected.text(), payload);

const star = worker.searchIndexResponse(indexRequest('*;q=0.8'), asset(200, { etag: 'W/"abc"' }));
assert.equal(star.headers.get('Content-Encoding'), 'gzip');
assert.equal(star.headers.get('ETag'), 'W/"abc"');

const explicitNo = worker.searchIndexResponse(indexRequest('gzip;q=0, *'), asset(200));
assert.equal(explicitNo.headers.get('Content-Encoding'), null);
assert.equal(explicitNo.headers.get('ETag'), '"abc-identity"');

const head = worker.searchIndexResponse(indexRequest('gzip', 'HEAD'), asset(200));
assert.equal(head.headers.get('Content-Encoding'), 'gzip');
assert.equal(head.headers.get('Content-Length'), String(gzipped.length));
assert.equal(await head.text(), '');

const notModified = worker.searchIndexResponse(indexRequest('gzip'), asset(304));
assert.equal(notModified.status, 304);
assert.equal(notModified.headers.get('Content-Encoding'), 'gzip');
assert.equal(await notModified.text(), '');

assert.equal(worker.searchIndexResponse(indexRequest('gzip'), asset(404)), null);

const gzipAsset = asset(200);
const identityAsset = asset(200);
const OriginalResponse = globalThis.Response;
const responseInits = [];
globalThis.Response = class extends OriginalResponse {
    constructor(body, init) {
        responseInits.push(init);
        super(body, init);
    }
};
try {
    worker.searchIndexResponse(indexRequest('gzip'), gzipAsset);
    worker.searchIndexResponse(indexRequest('identity'), identityAsset);
} finally {
    globalThis.Response = OriginalResponse;
}
assert.equal(responseInits.length, 2);
assert.equal(responseInits[0].encodeBody, 'manual');
assert.equal(responseInits[1].encodeBody, undefined);

assert.equal(
    worker.rewriteIfNoneMatch('"abc-identity", W/"def-identity", "zzz"', true),
    '"abc", W/"def"',
);
assert.equal(worker.rewriteIfNoneMatch('"abc", "abc-identity", W/"def-identity"', false), '"abc"');
assert.equal(worker.rewriteIfNoneMatch('"abc"', true), null);
assert.equal(worker.rewriteIfNoneMatch('"abc-identity"', false), null);
assert.equal(worker.rewriteIfNoneMatch('*', true), '*');
assert.equal(worker.rewriteIfNoneMatch('W/"abc-identity"', true), 'W/"abc"');

const indexUrl = 'https://leetcode.doocs.org/search/search_index.json';
async function forwarded(headers, response) {
    let seen;
    const res = await worker.default.fetch(new Request(indexUrl, { headers }), {
        ASSETS: {
            async fetch(request) {
                seen = request.headers.get('If-None-Match');
                return response;
            },
        },
    });
    return { res, seen };
}

const identityHit = await forwarded(
    { 'Accept-Encoding': 'identity', 'If-None-Match': '"abc-identity", W/"def-identity", "zzz"' },
    asset(304, { etag: '"abc"' }),
);
assert.equal(identityHit.seen, '"abc", W/"def"');
assert.equal(identityHit.res.status, 304);
assert.equal(identityHit.res.headers.get('ETag'), '"abc-identity"');
assert.equal(identityHit.res.headers.get('Content-Encoding'), null);
assert.equal(await identityHit.res.text(), '');

const gzipHit = await forwarded(
    { 'Accept-Encoding': 'gzip', 'If-None-Match': '"abc", "abc-identity"' },
    asset(304),
);
assert.equal(gzipHit.seen, '"abc"');
assert.equal(gzipHit.res.status, 304);
assert.equal(gzipHit.res.headers.get('ETag'), '"abc"');
assert.equal(gzipHit.res.headers.get('Content-Encoding'), 'gzip');

const cross = await forwarded({ 'If-None-Match': '"abc"' }, asset(200));
assert.equal(cross.seen, null);
assert.equal(cross.res.headers.get('ETag'), '"abc-identity"');
assert.equal(await cross.res.text(), payload);

const calls = [];
const env = {
    ASSETS: {
        async fetch(request) {
            calls.push(request);
            const url = new URL(request.url);
            if (url.pathname.endsWith('.gz')) {
                assert.equal(request.headers.get('Accept-Encoding'), null);
                return asset(200);
            }
            return new Response('plain', { status: 200 });
        },
    },
};

const viaWorker = await worker.default.fetch(indexRequest('gzip'), env);
assert.equal(viaWorker.headers.get('Content-Encoding'), 'gzip');
assert.equal(gunzipSync(Buffer.from(await viaWorker.arrayBuffer())).toString(), payload);
assert.equal(new URL(calls[0].url).pathname, '/search/search_index.json.gz');

const other = await worker.default.fetch(new Request('https://leetcode.doocs.org/en/'), env);
assert.equal(await other.text(), 'plain');
assert.equal(calls[1].url, 'https://leetcode.doocs.org/en/');

const missing = await worker.default.fetch(indexRequest(null), {
    ASSETS: {
        async fetch(request) {
            if (new URL(request.url).pathname.endsWith('.gz')) {
                return new Response('missing', { status: 404 });
            }
            return new Response('fallback', { status: 200 });
        },
    },
});
assert.equal(await missing.text(), 'fallback');

console.log('worker tests ok');
