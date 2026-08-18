// ポルカ最小サービスワーカー：全画面アプリ（standalone）要件を満たすためだけの素通し。
// キャッシュは一切しない（古い画面が残ると打刻運用に害があるため、常にネットワーク優先）。
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { /* 素通し（respondWithしない＝通常のネットワーク動作） */ });
