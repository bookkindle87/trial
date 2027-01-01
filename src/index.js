export default {
  async fetch(request, env, ctx) {
    const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Trial Worker</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; margin: 0; padding: 24px; background: #faf7f2; color: #433937; }
    .card { max-width: 720px; margin: 0 auto; background: #fff; border: 1px solid #e3d6d2; border-radius: 16px; padding: 20px; }
    h1 { margin: 0 0 8px; font-size: 20px; }
    p { margin: 0; color: #6e5f5c; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Trial Worker Aktif</h1>
    <p>Entry point <code>src/index.js</code> berhasil terpasang untuk deployment Cloudflare Workers.</p>
  </div>
</body>
</html>`;
    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
