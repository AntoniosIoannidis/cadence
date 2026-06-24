/**
 * Lightweight health check for uptime monitors and CI smoke tests.
 * Always computed fresh so it reflects the running instance.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({
    status: "ok",
    service: "cadence",
    timestamp: new Date().toISOString(),
  });
}
