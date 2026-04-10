self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'DroidSim OS';
  const options = {
    body: data.body || 'Yangi xabar keldi',
    icon: 'https://picsum.photos/seed/droid/192/192',
    badge: 'https://picsum.photos/seed/droid/192/192'
  };

  event.waitUntil(self.registration.showNotification(title, options));
});
