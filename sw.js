/**
 * DBSLagosFashion - Progressive Web App Service Worker
 * Implements Stale-While-Revalidate and Offline-First Caching for Data Saving
 */

const CACHE_NAME = 'dbs-lagos-cache-v2';
const STATIC_ASSETS = [
    './',
    './index.html',
    './catalog.html',
    './product.html',
    './cart.html',
    './checkout.html',
    './order-confirmation.html',
    './about.html',
    './contact.html',
    './css/style.css',
    './js/products.js',
    './js/app.js',
    './js/checkout.js',
    './images/logo.svg',
    './images/hero-banner.svg',
    './images/real-adire-kimono.jpeg',
    './images/real-agbada-set.jpeg',
    './images/real-peplum-blouse.jpeg',
    './images/real-cord-kaftan.jpg',
    './images/real-asooke-bundle.jpeg',
    './images/real-maxi-dress.jpeg',
    './manifest.json'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    // Only cache GET requests
    if (event.request.method !== 'GET') return;

    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            // Return cached asset if available, while fetching updated version in background
            const fetchPromise = fetch(event.request).then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200) {
                    const responseToCache = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseToCache);
                    });
                }
                return networkResponse;
            }).catch(() => {
                // Return fallback if completely offline
                return cachedResponse;
            });

            return cachedResponse || fetchPromise;
        })
    );
});


