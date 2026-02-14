import cors from "cors";

import express from "express";
import { createServer } from "http";
import * as xrpc from "@atproto/xrpc-server";

const lexicons = [
  {
    lexicon: 1,
    id: "io.example.ping",
    defs: {
      main: {
        type: "procedure",
        input: {
          encoding: "application/json",
          schema: {
            type: "object",
            required: ["message"],
            properties: { message: { type: "string" } },
          },
        },
        output: {
          encoding: "application/json",
          schema: {
            type: "object",
            required: ["message"],
            properties: { message: { type: "string" } },
          },
        },
      },
    },
  },
];

async function main() {
  // Create XRPC server
  const xrpcServer = xrpc.createServer(lexicons);

  xrpcServer.method("io.example.ping", async function (ctx) {
    return {
      encoding: "application/json",
      body: { message: "It worked" },
    };
  });

  // Create Express app
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());

  // Mount XRPC routes
  app.use(xrpcServer.router);

  // Create HTTP server
  const server = createServer(app);

  // Start server
  server.listen(3000, () => {
    console.info("Running on port 3000");
  });
}

main().catch((err) => {
  console.error("Fatal error starting server:", err);
  process.exit(1);
});
