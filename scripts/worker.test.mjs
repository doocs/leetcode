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
