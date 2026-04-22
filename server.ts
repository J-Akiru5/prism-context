import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for MCP-like Context Fetching
  // In a real scenario, this would authenticate the AI Agent (via API Key)
  app.get("/api/context/:projectId", (req, res) => {
    const { projectId } = req.params;
    // Mock response for context engine
    res.json({
      project: projectId,
      status: "context_synchronized",
      rules_version: "2.1.0",
      timestamp: new Date().toISOString(),
      governance_mode: "enforcement",
      summary: "Agent context retrieved from Prism Engine."
    });
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", engine: "Prism", version: "MVP-1.0" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Prism Context Engine running on http://localhost:${PORT}`);
  });
}

startServer();
