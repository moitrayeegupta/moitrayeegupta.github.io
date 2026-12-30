/* Lets My desk open without internet. It only looks after desk.html, never the rest of the website. */
const SHELL = 'desk-shell-1';
const SDK = 'https://www.gstatic.com/firebasejs/';
const FILES = ['desk.html', 'desk-evening.jpg', 'desk-day.jpg', 'desk-icon-192.png', 'desk.webmanifest',
  SDK + '13.5.1/firebase-app.js', SDK + '13.5.1/firebase-auth.js', SDK + '13.5.1/firebase-firestore.js'];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(SHELL);
  await c.addAll(FILES);
  self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('desk-shell-') && k !== SHELL) await caches.delete(k);
  await self.clients.claim();
})()));

const keep = async (key, res) => {
  if (res.ok) await (await caches.open(SHELL)).put(key, res.clone());
  return res;
};

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  /* the page: newest version first, the saved one if there is no answer in 5 seconds */
  if (r.mode === 'navigate') {
    const net = fetch(r).then(res => keep('desk.html', res));
    e.waitUntil(net.catch(() => {}));
    e.respondWith((async () => {
      const saved = await caches.match('desk.html');
      if (!saved) return net;
      const slow = new Promise(ok => setTimeout(() => ok(saved), 5000));
      return Promise.race([net.catch(() => saved), slow]);
    })());
    return;
  }
  /* Firebase code, fonts and pictures: saved copy first */
  const own = u.origin === self.location.origin && /\/desk-[\w-]+\.(jpg|png)$/.test(u.pathname);
  if (r.url.startsWith(SDK) || own || u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com')
    e.respondWith(caches.match(r).then(hit => hit || fetch(u.host === 'fonts.googleapis.com' ? r.url : r).then(res => keep(r, res))));
});

/* Android only: once in a while, look at the saved dates and show what is due */
self.addEventListener('periodicsync', e => {
  if (e.tag === 'due') e.waitUntil(due());
});
async function due() {
  const c = await caches.open('desk-due'), hit = await c.match('due.json');
  if (!hit) return;
  const { items, last } = await hit.json(), day = n => {
    const d = new Date(); d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  const L = items.filter(i => i.d <= day(1) && !(i.m && i.d < day(0)));
  if (last === day(0) || !L.length) return;
  await self.registration.showNotification(`${L.length} ${L.length === 1 ? 'thing is' : 'things are'} due`, {
    body: L.slice(0, 4).map(i => i.t).join('\n'), tag: 'desk-due', icon: 'desk-icon-192.png'
  });
  await c.put('due.json', new Response(JSON.stringify({ items, last: day(0) })));
}

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    for (const w of await self.clients.matchAll({ type: 'window' })) if ('focus' in w) return w.focus();
    return self.clients.openWindow('desk.html#today');
  })());
});
