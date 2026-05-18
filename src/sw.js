import { precacheAndRoute } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import { CacheFirst, NetworkFirst } from "workbox-strategies";
import { CacheableResponsePlugin } from "workbox-cacheable-response";

precacheAndRoute(self.__WB_MANIFEST);

registerRoute(
    ({ request }) => 
        request.url.pathname.includes("/model/") &&
        (url.pathname.endsWith(".json") || url.pathname.endsWith(".bin")),
    new CacheFirst({
        cacheName: "ai-model-cache",
        plugins: [
            new CacheableResponsePlugin({
                statuses: [0, 200],
            }),
        ],
    })
);

registerRoute(
    ({ url }) => url.origin === "https://fonts.googleapis.com",
    new CacheFirst({ cacheName: "google-fonts-cache"})
);

registerRoute(
    ({ url }) => url.origin === "https://fonts.gstatic.com",
    new CacheFirst({ cacheName: "google-fonts-static-cache" })
);

registerRoute(
    ({ url}) => url.pathname.startsWith("/api/"),
    new NetworkFirst({ cacheName: "api-cache" })
);