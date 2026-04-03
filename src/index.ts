/**
 * Workshop entry point — no UI.
 *
 * MCP (Model Context Protocol) pieces you will often touch in a server or client:
 * - Transport: how messages move (stdio, HTTP/SSE, etc.).
 * - Server: exposes tools, resources, and prompts to a host (e.g. an IDE).
 * - Tools: named actions the model can invoke with structured arguments.
 * - Resources: read-only URIs the host can fetch for context.
 * - Prompts: reusable prompt templates registered by the server.
 */

export function main(): void {
  console.log("Workshop scaffold is ready. Run `npm run dev` or `npm start` after `npm run build`.");
}

main();
