/**
 * ============================================================
 * JARVIS_X - Service Worker
 * Version: 1.0.0
 * Description: Production-ready service worker for offline support
 * ============================================================
 */

// ============================================================
// 1. CACHE CONFIGURATION
// ============================================================

const CACHE_NAME = 'JARVIS_X-v1';
const OFFLINE_URL = 'offline.html';

// ============================================================
// 2. FILES TO CACHE
// ============================================================

const urlsToCache = [
  // HTML Pages
  './',
  'index.html',
  'about.html',
  'features.html',
  'pricing.html',
  'download.html',
  'contact.html',
  'faq.html',
  'docs.html',
  'privacy.html',
  'terms.html',
  '404.html',
  'offline.html',
  
  // Authentication Pages
  'login.html',
  'register.html',
  'signup.html',
  'forgot-password.html',
  'otp.html',
  
  // Dashboard Pages
  'dashboard.html',
  'profile.html',
  'settings.html',
  
  // CSS Files
  'style.css',
  
  // JavaScript Files
  'app.js',
  'script.js',
  'boot.js',
  'desktop.js',
  'window.js',
  'taskbar.js',
  'startmenu.js',
  
  // PWA Files
  'manifest.json',
  'icon-192x192.png',
  'icon-512x512.png',
  
  // Fonts (Google Fonts may not work offline, but we'll cache them)
  'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600;700;800&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css'
];

// ============================================================
// 3. INSTALL EVENT - Cache all assets
// ============================================================

self.addEventListener('install', function(event) {
  console.log('[Service Worker] Installing...');
  
  // Skip waiting to activate immediately
  self.skipWaiting();
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log('[Service Worker] Caching app shell and assets...');
        // Add all files to cache
        return cache.addAll(urlsToCache);
      })
      .then(function() {
        console.log('[Service Worker] Installation complete!');
      })
      .catch(function(error) {
        console.error('[Service Worker] Installation failed:', error);
      })
  );
});

// ============================================================
// 4. ACTIVATE EVENT - Clean up old caches
// ============================================================

self.addEventListener('activate', function(event) {
  console.log('[Service Worker] Activating...');
  
  // Claim clients to take control immediately
  event.waitUntil(
    self.clients.claim()
  );
  
  // Delete old caches
  event.waitUntil(
    caches.keys()
      .then(function(cacheNames) {
        return Promise.all(
          cacheNames.map(function(cacheName) {
            // Delete all caches except the current one
            if (cacheName !== CACHE_NAME) {
              console.log('[Service Worker] Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(function() {
        console.log('[Service Worker] Activation complete!');
        // Notify clients that the service worker is ready
        return self.clients.matchAll()
          .then(function(clients) {
            clients.forEach(function(client) {
              client.postMessage({
                type: 'SW_ACTIVATED',
                message: 'Service Worker activated successfully!'
              });
            });
          });
      })
  );
});

// ============================================================
// 5. FETCH EVENT - Handle network requests
// ============================================================

self.addEventListener('fetch', function(event) {
  const requestUrl = new URL(event.request.url);
  
  // Skip cross-origin requests (except font CDNs)
  if (requestUrl.origin !== self.location.origin && 
      !requestUrl.href.includes('fonts.googleapis.com') &&
      !requestUrl.href.includes('cdnjs.cloudflare.com')) {
    // Allow cross-origin requests to pass through
    return;
  }
  
  // Check if the request is for an HTML page
  const isHTMLPage = event.request.headers.get('accept') && 
                     event.request.headers.get('accept').includes('text/html') &&
                     !requestUrl.pathname.includes('.css') &&
                     !requestUrl.pathname.includes('.js') &&
                     !requestUrl.pathname.includes('.png') &&
                     !requestUrl.pathname.includes('.jpg') &&
                     !requestUrl.pathname.includes('.jpeg') &&
                     !requestUrl.pathname.includes('.svg') &&
                     !requestUrl.pathname.includes('.webp') &&
                     !requestUrl.pathname.includes('.ico') &&
                     !requestUrl.pathname.includes('.json');
  
  // Check if it's a static asset (CSS, JS, images)
  const isStaticAsset = requestUrl.pathname.includes('.css') ||
                        requestUrl.pathname.includes('.js') ||
                        requestUrl.pathname.includes('.png') ||
                        requestUrl.pathname.includes('.jpg') ||
                        requestUrl.pathname.includes('.jpeg') ||
                        requestUrl.pathname.includes('.svg') ||
                        requestUrl.pathname.includes('.webp') ||
                        requestUrl.pathname.includes('.ico') ||
                        requestUrl.pathname.includes('.json') ||
                        requestUrl.href.includes('fonts.googleapis.com') ||
                        requestUrl.href.includes('cdnjs.cloudflare.com');
  
  // ============================================================
  // 5a. HTML Pages - Network First strategy with offline fallback
  // ============================================================
  
  if (isHTMLPage) {
    event.respondWith(
      fetch(event.request)
        .then(function(response) {
          // Cache the latest version of the page
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME)
              .then(function(cache) {
                cache.put(event.request, responseClone);
              });
          }
          return response;
        })
        .catch(function() {
          // If network fails, try to serve from cache
          return caches.match(event.request)
            .then(function(cachedResponse) {
              if (cachedResponse) {
                return cachedResponse;
              }
              // If not in cache, serve offline fallback page
              return caches.match(OFFLINE_URL)
                .then(function(offlineResponse) {
                  if (offlineResponse) {
                    return offlineResponse;
                  }
                  // If offline fallback not available, show simple offline message
                  return new Response(
                    '<!DOCTYPE html><html><head><title>Offline</title><style>body{background:#050A14;color:#EAF6FF;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;text-align:center;padding:20px;}</style></head><body><h1 style="font-family:Orbitron,monospace;font-size:2rem;color:#00E5FF;">🔌 Offline</h1><p style="color:#8EBBC6;margin-top:12px;">You are offline. Please check your internet connection and try again.</p></body></html>',
                    {
                      status: 503,
                      statusText: 'Service Unavailable',
                      headers: new Headers({ 'Content-Type': 'text/html' })
                    }
                  );
                });
            });
        })
    );
    return;
  }
  
  // ============================================================
  // 5b. Static Assets - Cache First strategy
  // ============================================================
  
  if (isStaticAsset) {
    event.respondWith(
      caches.match(event.request)
        .then(function(cachedResponse) {
          // Return cached response if available
          if (cachedResponse) {
            // Update cache in background for fresh content
            fetch(event.request)
              .then(function(networkResponse) {
                if (networkResponse && networkResponse.status === 200) {
                  caches.open(CACHE_NAME)
                    .then(function(cache) {
                      cache.put(event.request, networkResponse);
                    });
                }
              })
              .catch(function() {
                // Silently fail if network request fails
              });
            return cachedResponse;
          }
          
          // If not in cache, fetch from network
          return fetch(event.request)
            .then(function(networkResponse) {
              // Check if we received a valid response
              if (networkResponse && networkResponse.status === 200) {
                const responseClone = networkResponse.clone();
                caches.open(CACHE_NAME)
                  .then(function(cache) {
                    cache.put(event.request, responseClone);
                  });
              }
              return networkResponse;
            })
            .catch(function() {
              // Return offline fallback for images
              if (event.request.url.match(/\.(png|jpg|jpeg|svg|webp)$/)) {
                return new Response(
                  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#0A1220"/><text x="100" y="100" font-family="Arial,sans-serif" font-size="20" fill="#4D6A75" text-anchor="middle" dy=".3em">📷</text><text x="100" y="130" font-family="Arial,sans-serif" font-size="12" fill="#4D6A75" text-anchor="middle">Offline</text></svg>',
                  {
                    status: 200,
                    headers: new Headers({ 'Content-Type': 'image/svg+xml' })
                  }
                );
              }
              return null;
            });
        })
    );
    return;
  }
  
  // ============================================================
  // 5c. All Other Requests - Network First
  // ============================================================
  
  event.respondWith(
    fetch(event.request)
      .then(function(response) {
        // Cache successful responses
        if (response && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME)
            .then(function(cache) {
              cache.put(event.request, responseClone);
            });
        }
        return response;
      })
      .catch(function() {
        // Try to serve from cache
        return caches.match(event.request)
          .then(function(cachedResponse) {
            if (cachedResponse) {
              return cachedResponse;
            }
            // Return a simple offline response for non-cached requests
            return new Response(
              JSON.stringify({
                status: 'offline',
                message: 'You are currently offline. Please check your internet connection.'
              }),
              {
                status: 503,
                headers: new Headers({ 'Content-Type': 'application/json' })
              }
            );
          });
      })
  );
});

// ============================================================
// 6. MESSAGE EVENT - Handle messages from clients
// ============================================================

self.addEventListener('message', function(event) {
  const data = event.data;
  
  if (!data) return;
  
  // Handle skip waiting message
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  // Handle cache cleanup
  if (data.type === 'CLEAN_CACHES') {
    caches.keys()
      .then(function(cacheNames) {
        return Promise.all(
          cacheNames.map(function(cacheName) {
            if (cacheName !== CACHE_NAME) {
              return caches.delete(cacheName);
            }
          })
        );
      });
  }
  
  // Handle cache update
  if (data.type === 'UPDATE_CACHE') {
    event.waitUntil(
      caches.open(CACHE_NAME)
        .then(function(cache) {
          return cache.addAll(urlsToCache);
        })
    );
  }
});

// ============================================================
// 7. PERIODIC SYNC (Optional - for background updates)
// ============================================================

// This event is triggered when periodic sync is enabled
self.addEventListener('periodicsync', function(event) {
  if (event.tag === 'update-cache') {
    event.waitUntil(
      caches.open(CACHE_NAME)
        .then(function(cache) {
          console.log('[Service Worker] Periodic sync: Updating cache...');
          return cache.addAll(urlsToCache);
        })
    );
  }
});

// ============================================================
// 8. ERROR HANDLING
// ============================================================

self.addEventListener('error', function(event) {
  console.error('[Service Worker] Error:', event.message);
  // You could send error reports to an analytics service here
});

self.addEventListener('unhandledrejection', function(event) {
  console.error('[Service Worker] Unhandled rejection:', event.reason);
});

// ============================================================
// 9. LOGGING
// ============================================================

console.log('[Service Worker] JARVIS_X Service Worker loaded');
console.log('[Service Worker] Cache Name:', CACHE_NAME);
console.log('[Service Worker] Files to cache:', urlsToCache.length, 'files');