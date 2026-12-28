// Stands in for the Supabase calls the site makes, so tests need no real database.
// The access rules inside the real database are covered by `npm run test:db`.
import { randomUUID } from "node:crypto";
import { createServer } from "node:http";

const roles = { "admin@example.test": "admin", "teacher@example.test": "teacher", "student@example.test": "student" };
const leads = [];
const attempts = new Map();
const reviews = new Map();
const aiCalls = [];

const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
const token = (email) =>
  `${encode({ alg: "HS256", typ: "JWT" })}.${encode({ sub: email, exp: Math.floor(Date.now() / 1000) + 3600 })}.${encode("signature")}`;
const user = (email) => ({ id: email, email, aud: "authenticated", app_metadata: {}, user_metadata: {} });

function signedInAs(request) {
  const payload = request.headers.authorization?.split(".")[1];
  return payload ? JSON.parse(Buffer.from(payload, "base64url").toString()).sub : undefined;
}

createServer(async (request, response) => {
  let body = "";
  for await (const chunk of request) body += chunk;
  const url = new URL(request.url, "http://localhost");
  const reply = (status, value, headers = {}) => {
    response.writeHead(status, { "content-type": "application/json", ...headers });
    response.end(value === undefined ? undefined : JSON.stringify(value));
  };
  const fromServer = request.headers.apikey === "test-secret";
  const email = signedInAs(request);
  const isAdmin = roles[email] === "admin";
  const equals = (column) => url.searchParams.get(column)?.replace(/^eq\./, "");

  switch (`${request.method} ${url.pathname}`) {
    case "GET /leads":
      return reply(200, leads);
    case "POST /rest/v1/rpc/take_rate_limit": {
      if (!fromServer) return reply(401, {});
      const { p_key_hash, p_limit } = JSON.parse(body);
      const count = (attempts.get(p_key_hash) ?? 0) + 1;
      attempts.set(p_key_hash, count);
      return reply(200, count <= p_limit);
    }
    case "POST /rest/v1/rpc/start_ai_call": {
      if (!fromServer) return reply(401, {});
      const { p_feature, p_max_cost_micros, p_daily_budget_micros } = JSON.parse(body);
      if (p_max_cost_micros > p_daily_budget_micros) return reply(200, null);
      aiCalls.push(p_feature);
      return reply(200, randomUUID());
    }
    case "POST /rest/v1/rpc/finish_ai_call":
      return fromServer ? reply(204) : reply(401, {});
    case "GET /rest/v1/ai_usage_daily": {
      const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Belgrade" }).format(new Date());
      const rows = [...new Set(aiCalls)].map((feature) => ({
        day,
        feature,
        calls: aiCalls.filter((call) => call === feature).length,
        audio_seconds: 0,
        cost_micros: 850_000 / new Set(aiCalls).size,
      }));
      return reply(200, isAdmin ? rows : []);
    }
    case "POST /auth/v1/token": {
      const input = JSON.parse(body);
      if (!roles[input.email] || input.password !== "correct") {
        return reply(400, { code: "invalid_credentials", message: "Invalid login credentials" });
      }
      return reply(200, {
        access_token: token(input.email),
        refresh_token: "refresh",
        token_type: "bearer",
        expires_in: 3600,
        user: user(input.email),
      });
    }
    case "GET /auth/v1/user":
      return email ? reply(200, user(email)) : reply(401, {});
    case "POST /auth/v1/logout":
      return reply(204);
    case "GET /rest/v1/profiles":
      return reply(200, roles[email] ? [{ role: roles[email], active: true }] : []);
    case "POST /rest/v1/leads":
      if (!fromServer) return reply(401, {});
      leads.push({ id: randomUUID(), created_at: new Date().toISOString(), status: "new", notes: "", ...JSON.parse(body) });
      return reply(201);
    case "GET /rest/v1/leads": {
      const found = isAdmin ? leads.filter((lead) => !equals("status") || lead.status === equals("status")) : [];
      return reply(200, found, { "content-range": `0-${found.length}/${found.length}` });
    }
    case "PATCH /rest/v1/leads":
    case "DELETE /rest/v1/leads": {
      const index = isAdmin ? leads.findIndex((lead) => lead.id === equals("id")) : -1;
      if (index < 0) return reply(200, []);
      const { id } = leads[index];
      if (request.method === "DELETE") leads.splice(index, 1);
      else Object.assign(leads[index], JSON.parse(body));
      return reply(200, [{ id }]);
    }
    case "GET /rest/v1/content_reviews":
      return reply(200, isAdmin || roles[email] === "teacher" ? [...reviews.values()] : []);
    case "POST /rest/v1/content_reviews": {
      if (!isAdmin && roles[email] !== "teacher") return reply(403, { code: "42501" });
      const review = JSON.parse(body);
      reviews.set(review.item_key, review);
      return reply(201);
    }
    default:
      return reply(404, {});
  }
}).listen(3101);
