import assert from 'node:assert/strict';
import test from 'node:test';
import http from 'node:http';

// Helper to make requests without external libraries
function makeRequest({ path, method = 'GET', headers, port }, body) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: 'localhost',
        port,
        path,
        method,
        headers
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          resolve({ statusCode: res.statusCode, body: data });
        });
      }
    );
    req.on('error', reject);
    if (body) {
      req.write(body);
    }
    req.end();
  });
}

function startTestServer() {
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });
}

test('health endpoint responds with ok', async () => {
  const { server, port } = await startTestServer();
  const res = await makeRequest({ path: '/health', port });
  server.close();
  assert.equal(res.statusCode, 200);
  const json = JSON.parse(res.body);
  assert.equal(json.status, 'ok');
});


