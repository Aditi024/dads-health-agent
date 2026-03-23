const CACHE_NAME = "dha-v1";
const ASSETS_TO_CACHE = ["/", "/medications", "/recipes"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => caches.match("/"));
    })
  );
});

// 8 AM notification scheduling
let notificationScheduled = false;

function scheduleNotification() {
  if (notificationScheduled) return;
  notificationScheduled = true;

  function checkAndNotify() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    if (hours === 8 && minutes === 0) {
      self.registration.showNotification("Good morning, Hitesh! 🌅", {
        body: "Time for your morning medicines and a healthy start to the day.",
        icon: "/icons/icon-192.png",
        badge: "/icons/icon-192.png",
        tag: "morning-reminder",
        renotify: false,
      });
    }
  }

  setInterval(checkAndNotify, 60000);
}

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SCHEDULE_NOTIFICATION") {
    scheduleNotification();
  }
});
