// Deno Deploy - 热搜 API 代理
// 最简版本：先验证 Deno Deploy 能否正常部署

const CORS_HEADERS: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: CORS_HEADERS });
  }

  const url = new URL(req.url);

  if (url.pathname === '/api') {
    return new Response(JSON.stringify({
      success: true,
      message: 'API is alive!',
      time: new Date().toISOString(),
    }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
        ...CORS_HEADERS,
      },
    });
  }

  return new Response('<h1>API is running</h1>', {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=UTF-8' },
  });
});
