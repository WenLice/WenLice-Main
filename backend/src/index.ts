import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import servicesRouter from "./routes/services.js";
import blogRouter from "./routes/blog.js";
import contactRouter from "./routes/contact.js";

const app = express();
const PORT = Number(process.env.PORT) || 3001;

// Security headers (Helmet sets X-Content-Type-Options, X-Frame-Options, HSTS, etc.)
app.use(
  helmet({
    contentSecurityPolicy: false, // API returns JSON only; set CSP on the frontend server if you serve HTML
    crossOriginEmbedderPolicy: false, // Allow cross-origin fetches from your frontend
  })
);

// Optional: restrict CORS to your frontend origin in production (set ALLOWED_ORIGIN env)
const allowedOrigin = process.env.ALLOWED_ORIGIN;
app.use(
  cors({
    origin: allowedOrigin ? allowedOrigin.split(",").map((o) => o.trim()) : true,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "100kb" })); // Limit body size to reduce DoS risk

// Limit contact form to 5 submissions per 15 minutes per IP (optional; remove if using a reverse proxy that handles rate limiting)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: "Too many submissions. Please try again later." },
});
app.use("/api/contact", contactLimiter);

app.use("/api/services", servicesRouter);
app.use("/api/blog", blogRouter);
app.use("/api/contact", contactRouter);

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`WenLice API running at http://localhost:${PORT}`);
});
