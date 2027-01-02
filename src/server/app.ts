import express from "express";
import type { Express, ErrorRequestHandler, Request } from "express";
import type { ServerResponse } from "node:http";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import session from "express-session";
import type { AccountPolicy } from "./account-policy.js";
import {
  accountRoutes,
  sessionCookieName,
  sessionCookieScope,
} from "./account-routes.js";
import type { AccountRuntime } from "./configuration.js";
import { BlockedSessionRefusal } from "./database.js";
import { writeFailure } from "./log-line.js";
import type { LineFields } from "./log-line.js";
import { ownerRoutes } from "./owner-routes.js";
import { savedGameRoutes } from "./saved-game-routes.js";
import { clientAddress, trustProxy } from "./transport.js";

// The built game, found next to the compiled server (dist/server -> dist/public),
// so the app serves the same files whatever the working directory is.
const publicDirectory = fileURLToPath(new URL("../public/", import.meta.url));
const page = join(publicDirectory, "index.html");

// A browser keeps a file of the game and asks at each use whether it is current,
// by the validator Express makes from the file's size and time; the page itself
// is not kept (D-660). `private` keeps the files out of shared caches.
function setCachePolicy(response: ServerResponse, path: string): void {
  response.setHeader(
    "Cache-Control",
    path === page ? "no-store" : "private, no-cache",
  );
}

// Only the stored session names the account, and a request with none names none.
function sessionFields(request: Request): LineFields {
  const accountId: unknown = request.session?.accountId;
  return typeof accountId === "string" ? { accountId } : {};
}

export function createApp(
  runtime: AccountRuntime | null = null,
  policy?: AccountPolicy,
): Express {
  const app = express();

  if (runtime) {
    app.set("trust proxy", trustProxy(runtime.configuration.proxyMode));
    const sessions = session({
      name: sessionCookieName,
      secret: runtime.configuration.secrets,
      store: runtime.store,
      resave: false,
      saveUninitialized: false,
      rolling: true,
      cookie: {
        ...sessionCookieScope,
        maxAge: 30 * 24 * 60 * 60 * 1000,
      },
    });
    app.use((request, response, next) => {
      const address = clientAddress(request, runtime.configuration.proxyMode);
      response.locals.accountClientAddress = address;
      // Internal health probes and public files work without proxy metadata.
      // Such requests must not load, authorize or renew an account session.
      if (!address) {
        next();
        return;
      }
      response.setHeader("Cache-Control", "no-store");
      // The library reports a store that failed as the response ends, through
      // this `next`, wherever the request has got to. Past the last layer the
      // error would reach Express's own handler, which prints its stack and
      // message, so it stops here. An answer already ended stays whole. This
      // is the write that ends a response, and when the account's block
      // refused it, that is what the block intends and it leaves no line
      // (D-353); a write refused for any other cause does. The first store of
      // a session in `establishSession` is another write: it keeps its line.
      sessions(request, response, (error?: unknown) => {
        if (error && response.headersSent) {
          if (!(error instanceof BlockedSessionRefusal))
            writeFailure(
              "session",
              "app.sessions",
              error,
              sessionFields(request),
            );
          if (!response.writableEnded) response.destroy();
          return;
        }
        next(error);
      });
    });
  }

  app.use(accountRoutes(runtime, policy));
  app.use(savedGameRoutes(runtime));
  app.use(ownerRoutes(runtime));

  app.use("/api", (_request, response) => {
    response.status(404).json({ error: "Not found" });
  });

  app.use(express.static(publicDirectory, { setHeaders: setCachePolicy }));

  const errors: ErrorRequestHandler = (
    error: unknown,
    request,
    response,
    next,
  ) => {
    let status = 500;
    if (error && typeof error === "object" && "type" in error) {
      if (error.type === "entity.too.large") status = 413;
      else if (
        error.type === "encoding.unsupported" ||
        error.type === "charset.unsupported"
      )
        status = 415;
      else if (
        error.type === "entity.parse.failed" ||
        error.type === "entity.verify.failed" ||
        // A browser that breaks off sending its body (D-353).
        error.type === "request.aborted"
      )
        status = 400;
    }
    // A refused body is an expected refusal.
    if (status === 500)
      writeFailure("request", "app.errors", error, sessionFields(request));
    // A route's error after its answer began. Handed on with its error, Express
    // would print the stack and message the line above leaves out.
    if (response.headersSent) {
      response.destroy();
      next();
      return;
    }
    response.setHeader("Cache-Control", "no-store");
    response.status(status).json({
      error: status === 500 ? "Account service failed" : "Invalid request body",
    });
  };
  app.use(errors);

  return app;
}
