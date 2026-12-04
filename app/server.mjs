import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import { createConfiguredApi } from '../src/api.mjs';

const port = Number(process.env.PORT || 4190);
const route = createConfiguredApi();

createServer(async (incoming, outgoing) => {
  try {
    const request = new Request(`http://${incoming.headers.host || '127.0.0.1'}${incoming.url}`, {
      method: incoming.method,
      headers: incoming.headers,
      body: ['GET', 'HEAD'].includes(incoming.method) ? undefined : Readable.toWeb(incoming),
      duplex: 'half',
    });
    const response = await route(request);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    outgoing.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    outgoing.end(JSON.stringify({ error: 'internal_error', message: error.message }));
  }
}).listen(port, '127.0.0.1', () => {
  console.log(`ClassSaga em http://127.0.0.1:${port}`);
});
