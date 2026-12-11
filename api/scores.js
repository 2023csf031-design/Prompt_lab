// Shared leaderboard on Upstash Redis (Vercel Storage). Without it the app still works, scores stay on the device.
const U = process.env.KV_REST_API_URL, T = process.env.KV_REST_API_TOKEN;
const run = async cmds => (await fetch(U + "/pipeline", { method: "POST", headers: { Authorization: "Bearer " + T }, body: JSON.stringify(cmds) })).json();
module.exports = async (req, res) => {
  try {
    if (!U || !T) return res.json({ enabled: false, top: [] });
    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
      const id = String(b.id || "").slice(0, 40), name = String(b.name || "Anonymous").slice(0, 24), total = Math.max(0, Math.min(100, Number(b.total) || 0));
      if (!id) return res.status(400).json({ error: "id required" });
      await run([["ZADD", "ca:lb", "GT", total, id], ["HSET", "ca:names", id, name], ["HINCRBY", "ca:tries", id, 1]]);
    }
    const [z] = await run([["ZREVRANGE", "ca:lb", 0, 14, "WITHSCORES"]]);
    const a = z.result || [], ids = a.filter((_, i) => i % 2 === 0);
    let names = [], tries = [];
    if (ids.length) { const r = await run([["HMGET", "ca:names", ...ids], ["HMGET", "ca:tries", ...ids]]); names = r[0].result; tries = r[1].result; }
    res.json({ enabled: true, top: ids.map((id, i) => ({ name: names[i] || "Anonymous", best: Number(a[i * 2 + 1]), tries: Number(tries[i] || 1) })) });
  } catch (e) { res.status(500).json({ error: String(e.message || e) }); }
};
