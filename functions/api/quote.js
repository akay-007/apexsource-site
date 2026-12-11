async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0;
  let body = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) return body + decoder.decode();
    bytes += value.byteLength;
    if (bytes > 8000) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
}

export async function onRequest({ request, env }) {
  const headers = { 'Cache-Control': 'no-store' };
  if (request.method !== 'POST') {
    return Response.json({ ok: false }, { status: 405, headers: { ...headers, Allow: 'POST' } });
  }
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return Response.json({ ok: false }, { status: 403, headers });
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') {
    return Response.json({ ok: false }, { status: 415, headers });
  }
  if (!env.QUOTE_MAILER) return Response.json({ ok: false }, { status: 503, headers });

  try {
    const body = await readBody(request);
    if (body === null) return Response.json({ ok: false }, { status: 422, headers });
    const client = request.headers.get('CF-Connecting-IP') || 'unknown';
    const status = await env.QUOTE_MAILER.deliverInquiry(body, client);
    return Response.json({ ok: status === 200 }, { status, headers });
  } catch {
    return Response.json({ ok: false }, { status: 503, headers });
  }
}
