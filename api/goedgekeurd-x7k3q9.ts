/**
 * GET /api/goedgekeurd-x7k3q9 — pagina privata per l'invito QR (Casa Tahirsylaj).
 * Indirizzo non indovinabile, noindex, e dopo la scadenza risponde 404.
 * Scadenza: 23/12/2026 23:59 (Europe/Brussels). Poi si puo' cancellare questo file.
 */
const EXPIRES = Date.parse('2026-12-23T22:59:00Z');

const HTML = `<!DOCTYPE html>
<html lang="nl-BE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Goedgekeurd – Casa Tahirsylaj</title>
<style>
  :root{color-scheme:light dark;}
  *{box-sizing:border-box;}
  body{
    margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;
    background:#f5f5f7;color:#1d1d1f;
    font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Helvetica,Arial,sans-serif;
    -webkit-font-smoothing:antialiased;
  }
  .card{
    width:min(92vw,380px);padding:40px 28px 36px;text-align:center;
    background:#fff;border-radius:28px;
    box-shadow:0 1px 2px rgba(0,0,0,.04),0 12px 40px rgba(0,0,0,.08);
  }
  .badge{
    width:72px;height:72px;margin:0 auto 18px;border-radius:50%;
    background:#34c759;color:#fff;display:flex;align-items:center;justify-content:center;
    font-size:40px;font-weight:700;
  }
  .tag{font-size:13px;font-weight:500;color:#86868b;margin:0 0 10px;}
  h1{font-size:30px;line-height:1.15;font-weight:600;letter-spacing:-.02em;margin:0 0 12px;}
  p{font-size:16px;line-height:1.5;color:#6e6e73;margin:0;}
  @media (prefers-color-scheme:dark){
    body{background:#000;color:#f5f5f7;}
    .card{background:#1c1c1e;box-shadow:none;}
    .tag{color:#8e8e93;}
    p{color:#aeaeb2;}
  }
</style>
</head>
<body>
  <main class="card">
    <div class="badge">✓</div>
    <p class="tag">Casa Tahirsylaj</p>
    <h1>Goedgekeurd</h1>
    <p>Arne, je mag binnen in mijn huis. Welkom!</p>
  </main>
</body>
</html>
`;

export async function GET() {
  if (Date.now() > EXPIRES) {
    return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  return new Response(HTML, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
    },
  });
}
