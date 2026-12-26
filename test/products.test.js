const { test, before, after } = require("node:test");
const assert = require("node:assert");
const app = require("../src/app");

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

async function request(method, path, body) {
  const res = await fetch(baseUrl + path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

test("starts with no products", async () => {
  const res = await request("GET", "/products");
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, []);
});

test("creates a product and ignores a client-supplied id", async () => {
  const res = await request("POST", "/products", { id: 99, name: "Laptop", price: 1200 });
  assert.strictEqual(res.status, 201);
  assert.deepStrictEqual(res.body, {
    id: 1, name: "Laptop", description: "", price: 1200, quantity: 0,
  });
});

test("rejects invalid products", async () => {
  assert.strictEqual((await request("POST", "/products", {})).status, 400);
  assert.strictEqual((await request("POST", "/products")).status, 400);
  assert.strictEqual((await request("POST", "/products", { name: "X", price: -1 })).status, 400);
  assert.strictEqual((await request("POST", "/products", "{bad json")).status, 400);
});

test("gets all products and one by ID", async () => {
  assert.strictEqual((await request("GET", "/products")).body.length, 1);
  assert.strictEqual((await request("GET", "/products/1")).body.name, "Laptop");
});

test("updates only the fields sent", async () => {
  const res = await request("PUT", "/products/1", { price: 999 });
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.price, 999);
  assert.strictEqual(res.body.name, "Laptop");
  assert.strictEqual((await request("PUT", "/products/1", {})).status, 400);
});

test("deletes a product", async () => {
  assert.strictEqual((await request("DELETE", "/products/1")).status, 200);
  assert.strictEqual((await request("GET", "/products/1")).status, 404);
});

test("returns 404 for unknown products", async () => {
  for (const method of ["GET", "PUT", "DELETE"]) {
    const body = method === "PUT" ? { price: 1 } : undefined;
    assert.strictEqual((await request(method, "/products/500", body)).status, 404);
  }
});
