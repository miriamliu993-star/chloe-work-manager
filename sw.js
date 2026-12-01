// Network-first; no private data or API responses are cached.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// No fetch interception: always use the current hosted files and normal browser networking.
