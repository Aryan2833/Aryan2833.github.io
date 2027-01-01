// Lets Phantom open without internet, and takes what is shared to it from another app.
// A shared message is kept on the device only until the page opens it. Nothing is ever sent.
const PAGE = 'phantom-page-83e5d23ba2', READER = 'phantom-read-1', SHARED = 'phantom-shared';
const home = new URL('./', self.registration.scope).href;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(PAGE).then(c => c.add(new Request(home, { cache: 'no-cache' })))); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('phantom-') && ![PAGE, READER, SHARED].includes(k)) await caches.delete(k);
  await self.clients.claim();
})()));
async function take(request) {
  const box = await caches.open(SHARED);
  try {
    const form = await request.formData(), file = form.get('picture');
    const text = ['title', 'text', 'url'].map(k => form.get(k)).filter(x => typeof x === 'string' && x.trim()).join('\n');
    await box.put(home + 'shared-text', new Response(text));
    if (file && file.size) await box.put(home + 'shared-picture', new Response(file));
  } catch { /* the page opens empty and says so */ }
  return Response.redirect(home + '?shared', 303);
}
async function fromReader(request) {
  const box = await caches.open(READER), old = await box.match(request.url);
  if (old) return old;
  const r = await fetch(request);
  if (r.ok) await box.put(request.url, r.clone());
  return r;
}
async function page(request) {
  try {
    const r = await fetch(request);
    if (r.ok) { const copy = r.clone(); caches.open(PAGE).then(c => c.put(home, copy)); }
    return r;
  } catch (err) { const old = await caches.match(home); if (old) return old; throw err; }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (!u.href.startsWith(home)) return;
  const path = u.href.slice(home.length).split('?')[0];
  if (e.request.method === 'POST' && path === 'share') return e.respondWith(take(e.request));
  if (e.request.method !== 'GET') return;
  if (path.startsWith('read/')) return e.respondWith(fromReader(e.request));
  if (path === '' || path === 'index.html') e.respondWith(page(e.request));
});
