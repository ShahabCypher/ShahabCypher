import cors from "cors";
import axios from "axios";
import helmet from "helmet";
import express from "express";
import { SocksProxyAgent } from "socks-proxy-agent";

const app = express();
// Render puts Cloudflare and its load balancer in front: the visitor is 3 hops back
app.set("trust proxy", 3);
app.use(helmet());
// Keep API responses out of search engines too
app.use((req, res, next) => {
  res.set("X-Robots-Tag", "noindex, nofollow");
  next();
});
// CORS_ORIGINS: comma-separated allowed origins; unset allows any origin
app.use(
  cors({
    origin: process.env.CORS_ORIGINS
      ? process.env.CORS_ORIGINS.split(",").map((origin) => origin.trim())
      : "*",
  })
);
app.use(express.json());

// Socks5 proxy for development test
let axiosInstance = axios;
if (process.env.PROXY === "1") {
  const proxyUrl = process.env.SOCKS5_PROXY_URL;
  const agent = new SocksProxyAgent(proxyUrl);

  axiosInstance = axios.create({
    httpsAgent: agent,
    httpAgent: agent,
  });
}

// Same rules as the contact form; extra fields (old clients send userIp) are ignored
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const hasLength = (value, min, max) =>
  typeof value === "string" &&
  value.trim().length >= min &&
  value.trim().length <= max;

export const isValidMessage = (body) =>
  hasLength(body?.name, 2, 50) &&
  typeof body?.email === "string" &&
  EMAIL_REGEX.test(body.email) &&
  hasLength(body?.message, 10, 4000);

// shortcut: in-memory fixed window per process, reset by a restart; move to a shared store if the API ever runs on more than one instance
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const hits = new Map(); // ip -> { count, resetAt }

export const isRateLimited = (ip, now = Date.now()) => {
  const entry = hits.get(ip);
  if (!entry || now >= entry.resetAt) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
};

// Drop expired windows so the map does not grow without bound
setInterval(() => {
  const now = Date.now();
  for (const [ip, entry] of hits) if (now >= entry.resetAt) hits.delete(ip);
}, RATE_WINDOW_MS).unref();

app.post("/api/sendMessage", async (req, res) => {
  // Checked first, so invalid requests count too
  if (isRateLimited(req.ip)) {
    return res
      .status(429)
      .json({ error: "Too many messages, please try again later" });
  }

  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    if (!webhookUrl) {
      return res
        .status(500)
        .json({ error: "Discord webhook URL not configured" });
    }

    const body = req.body;
    if (!isValidMessage(body)) {
      return res.status(400).json({
        error: "Invalid name, email or message",
      });
    }

    const webhookData = {
      content: "<@654402138700644372>",
      embeds: [
        {
          author: {
            name: body.name,
          },
          title: `\`${body.email}\``,
          description: body.message,
          color: 55807,
          footer: {
            text: req.ip || "Sent at:",
          },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    await axiosInstance.post(webhookUrl, webhookData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });
  } catch (error) {
    console.error("Error sending message:", error);

    if (error.response) {
      res
        .status(error.response.status)
        .json({ error: "Failed to send message" });
    } else {
      res.status(500).json({ error: "Internal server error" });
    }
  }
});

app.get("/api/check", (req, res) => {
  res.status(200).json({ status: "ok" });
});

export const server = app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${server.address().port}`);
});
