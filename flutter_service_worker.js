'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "4f48bb88bfed20cf47902d3811848342",
"version.json": "d10bbb43534a4d50d377bbf4fafba8a0",
"index.html": "db6d9ae29674d77462092472c91bcfbd",
"/": "db6d9ae29674d77462092472c91bcfbd",
"privacy-policy.html": "d7ab8dbb8f246443e758da3fad2e457a",
"main.dart.js": "d5f414d9f425912a3811267b3ab3673c",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon1.png": "5dcef449791fa27946b3d35ad8803796",
"favicon.png": "de426094a45eac62dcb4d03d6a224a14",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"manifest.json": "1e51c797d21a4d28d54049385c5a309f",
"assets/NOTICES": "3c977f916143371d8513c759d3240b99",
"assets/FontManifest.json": "afe7afd71777cb9d3f2dd9040356da85",
"assets/AssetManifest.bin.json": "6e5b7088c6f7f80a73b96ca19db76dca",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "39ccbe36b48a6e5d45fedaee51e3c6ce",
"assets/fonts/MaterialIcons-Regular.otf": "1a077a217e51eee0503b78d119b3d927",
"assets/assets/images/numbers/8.png": "e182fdf83d83657d114287370e437d6c",
"assets/assets/images/numbers/9.png": "1b5b8a5875a773fe33b67093b71a5322",
"assets/assets/images/numbers/10.png": "5b1eb611799ab8d5a24193c7ec4027b1",
"assets/assets/images/numbers/4.png": "9866b8c545253d8b13eab050daf45b52",
"assets/assets/images/numbers/5.png": "8037a1f8b2b18c18df9d9f908ec6f3ac",
"assets/assets/images/numbers/7.png": "d6527927a38112822b379732dc2359d4",
"assets/assets/images/numbers/6.png": "13bac32ca7e471a32998f2e3eeade921",
"assets/assets/images/numbers/2.png": "974c774306f15820e23316a26650a457",
"assets/assets/images/numbers/3.png": "6b4678a746cd1a2b23194d859151fa18",
"assets/assets/images/numbers/1.png": "1ec955daf82c2e10128ffcde3051aba2",
"assets/assets/images/1234.png": "1e361de3de37b4374114d250c4db82c2",
"assets/assets/images/splashimages/splashLogo.png": "69ff43dc0e8b2cd4d7e55727b35550a3",
"assets/assets/images/cloud.png": "ac3396d6bb92c7109000779f3a02c7bb",
"assets/assets/images/next.png": "1f3fb883eba6688d38704318087e090a",
"assets/assets/images/alphabetImages/parrot.png": "d2510691f591059f3f4e4c545d1c698e",
"assets/assets/images/alphabetImages/dog.png": "2eab4cc2bf4258589f7e83470409f25e",
"assets/assets/images/alphabetImages/fan.png": "71f9ac395032677d9cf798c75eec7aa7",
"assets/assets/images/alphabetImages/king.png": "8282890cd6b236788c783d8694fd1843",
"assets/assets/images/alphabetImages/rabbit.png": "f75daa1a20eb5e5ac2d185b9bb075e23",
"assets/assets/images/alphabetImages/queen.png": "9f9d985bce5d1c84795fb978243298aa",
"assets/assets/images/alphabetImages/yak.png": "57202089a55a169e9b5013b07c80a8d7",
"assets/assets/images/alphabetImages/unicorn.png": "1a0a4cb2d300f9db5ddda9fd1c82a89e",
"assets/assets/images/alphabetImages/turtle.png": "afe0b9f9723122ab289c3e662c8b7b69",
"assets/assets/images/alphabetImages/ball.png": "aba347d7178f90da5134d5c097cf496d",
"assets/assets/images/alphabetImages/elephant.png": "0531a8b2dae2cee356fcc71c0c3642b5",
"assets/assets/images/alphabetImages/lion.png": "4a27531ca7bf163d00ad22a78d97f7d9",
"assets/assets/images/alphabetImages/helicopter.png": "d6a6beeaf9fe48ca1aaba9a58d0367e7",
"assets/assets/images/alphabetImages/stroke/parrot.png": "9f2b4eb3c360fff8de23d0a44bd8c1ba",
"assets/assets/images/alphabetImages/stroke/dog.png": "83df98be0cdc6d5f059208bb61e5d4d7",
"assets/assets/images/alphabetImages/stroke/fan.png": "71f9ac395032677d9cf798c75eec7aa7",
"assets/assets/images/alphabetImages/stroke/king.png": "51bf03df408180910f75333a8195af77",
"assets/assets/images/alphabetImages/stroke/rabbit.png": "8b82f259e720b759821237c9ad1ad00c",
"assets/assets/images/alphabetImages/stroke/queen.png": "cb592745d16a098c6b3ecbd5289342b5",
"assets/assets/images/alphabetImages/stroke/yak.png": "29c862e0684e4ec59102b69d5bcde02b",
"assets/assets/images/alphabetImages/stroke/unicorn.png": "b93d5a2d0dda41b702e3318f1b1ce210",
"assets/assets/images/alphabetImages/stroke/turtle.png": "edc161e31986a5c25dc4e27eeb1b9d5a",
"assets/assets/images/alphabetImages/stroke/ball.png": "c83e42cb43d49560bd50ee06632107e5",
"assets/assets/images/alphabetImages/stroke/elephant.png": "517835c7d114a7c0a0e3693ee2ccd42a",
"assets/assets/images/alphabetImages/stroke/lion.png": "c0018b3d1e4b466df5162970ceda0368",
"assets/assets/images/alphabetImages/stroke/helicopter.png": "d6a6beeaf9fe48ca1aaba9a58d0367e7",
"assets/assets/images/alphabetImages/stroke/zebra.png": "092a43a8e01985b8f663e987a1418385",
"assets/assets/images/alphabetImages/stroke/ink.png": "c9cc17a1efbc49da83e3b7698d68c3cd",
"assets/assets/images/alphabetImages/stroke/notebook.png": "55fd39424afee110bbdf7b55de4cef79",
"assets/assets/images/alphabetImages/stroke/watermelon.png": "9a889148e1698e185a6f75deaeaa83cf",
"assets/assets/images/alphabetImages/stroke/orange.png": "1a7de96418e27465f2baf8ed51078313",
"assets/assets/images/alphabetImages/stroke/van.png": "b3d7994a4d9d8df469f509ac9dcd4f05",
"assets/assets/images/alphabetImages/stroke/grapes.png": "e121a77ff3f4f0f88020fba067674fd2",
"assets/assets/images/alphabetImages/stroke/x'mas.png": "13f83d33993e3f20c7aeadc8aca44635",
"assets/assets/images/alphabetImages/stroke/apple.png": "b634d09ecbeae6d875b07e295fda172a",
"assets/assets/images/alphabetImages/stroke/cat.png": "0ab58b44509967f3b9daf837f6bd56d2",
"assets/assets/images/alphabetImages/stroke/monkey.png": "205cec8c25f6f8e97ab4ab81040cea58",
"assets/assets/images/alphabetImages/stroke/jelly.png": "d827bac8cc77c22d2f61c05702492415",
"assets/assets/images/alphabetImages/stroke/sun.png": "291bf468e4b4c3158d39c4100b598b9f",
"assets/assets/images/alphabetImages/zebra.png": "6e09fdcb9a962dbada431c50dea75336",
"assets/assets/images/alphabetImages/ink.png": "6d979e7aaf018ab90b53ae398d36b300",
"assets/assets/images/alphabetImages/notebook.png": "4dd57324ba78510ee929f5fb593617ec",
"assets/assets/images/alphabetImages/watermelon.png": "577cb7f40b9cc0dc1abd7c808b651ff3",
"assets/assets/images/alphabetImages/orange.png": "5df21981a232cc26a03a27a480aa7c0a",
"assets/assets/images/alphabetImages/van.png": "7ce71b4fc0761162339ead8f06a0e0b7",
"assets/assets/images/alphabetImages/grapes.png": "7c046e3f56572679bbc941d09d4dfce4",
"assets/assets/images/alphabetImages/x'mas.png": "06c75fac516d8b4b680f385651310ec0",
"assets/assets/images/alphabetImages/apple.png": "001872f7082ae322b648dc77c9a8144f",
"assets/assets/images/alphabetImages/cat.png": "afae89657e4eb6a27ff3fd32efbb4204",
"assets/assets/images/alphabetImages/monkey.png": "a7763cbccd554810632779588dd6bbd8",
"assets/assets/images/alphabetImages/jelly.png": "d827bac8cc77c22d2f61c05702492415",
"assets/assets/images/alphabetImages/sun.png": "3d7b3dc058f2a7b887c8392b8e1cb4b3",
"assets/assets/images/abcd.png": "e9be8cd80edc51ae519235d18bcbb977",
"assets/assets/images/fish.png": "6fb4831595820493cbd57ef79da5161d",
"assets/assets/fonts/Fredoka.ttf": "7b33fede4d21474771941dee2680864c",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
