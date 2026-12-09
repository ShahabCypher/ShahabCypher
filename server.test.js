import { test, after } from "node:test";
import assert from "node:assert/strict";

// Random port, and a webhook that goes nowhere: no test may reach Discord
process.env.PORT = "0";
process.env.DISCORD_WEBHOOK_URL = "http://127.0.0.1:9/never-called";
const { isValidMessage, isRateLimited, server } = await import("./server.js");
after(() => server.close());

const valid = { name: "Ann", email: "ann@example.com", message: "Hello there!" };

test("accepts a valid message, with or without the old userIp field", () => {
  assert.equal(isValidMessage(valid), true);
  assert.equal(isValidMessage({ ...valid, userIp: "1.2.3.4" }), true);
  assert.equal(isValidMessage({ ...valid, userIp: null }), true);
});

test("checks trimmed name and message lengths", () => {
  const ok = (field, value) => isValidMessage({ ...valid, [field]: value });
  assert.equal(ok("name", " A "), false);
  assert.equal(ok("name", "Al"), true);
  assert.equal(ok("name", "a".repeat(50)), true);
  assert.equal(ok("name", "a".repeat(51)), false);
  assert.equal(ok("message", "  123456789  "), false);
  assert.equal(ok("message", "1234567890"), true);
  assert.equal(ok("message", "a".repeat(4000)), true);
  assert.equal(ok("message", "a".repeat(4001)), false);
});

test("rejects bad emails, wrong types and missing bodies", () => {
  for (const email of ["", "ann", "ann@example", "ann @example.com"]) {
    assert.equal(isValidMessage({ ...valid, email }), false, email);
  }
  assert.equal(isValidMessage({ ...valid, name: 12345 }), false);
  assert.equal(isValidMessage({ ...valid, email: ["ann@example.com"] }), false);
  assert.equal(isValidMessage({ ...valid, message: { length: 20 } }), false);
  assert.equal(isValidMessage(undefined), false);
  assert.equal(isValidMessage({}), false);
});

test("allows 5 messages per IP per 15 minutes", () => {
  const start = 1_000_000;
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited("203.0.113.1", start), false);
  assert.equal(isRateLimited("203.0.113.1", start + 1000), true);
  assert.equal(isRateLimited("203.0.113.2", start + 1000), false); // other IPs unaffected
  assert.equal(isRateLimited("203.0.113.1", start + 15 * 60 * 1000), false); // new window
});

test("HTTP: health check, 400 on invalid payloads, 429 on the 6th request", async () => {
  const base = `http://127.0.0.1:${server.address().port}`;

  const check = await fetch(`${base}/api/check`);
  assert.equal(check.status, 200);
  assert.deepEqual(await check.json(), { status: "ok" });

  const statuses = [];
  for (let i = 0; i < 6; i++) {
    const res = await fetch(`${base}/api/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...valid, email: "not-an-email" }),
    });
    statuses.push(res.status);
  }
  assert.deepEqual(statuses, [400, 400, 400, 400, 400, 429]);
});
