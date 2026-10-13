import "dotenv/config";
import app from "./app.js";

const port = Number(process.env.PORT) || 4000;

const server = app.listen(port, () => {
  console.log(`CineTalk API running at http://localhost:${port}`);
});

function shutdown() {
  server.close(() => {
    console.log("CineTalk API server stopped.");
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
