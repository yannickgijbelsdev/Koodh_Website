import { claraDiagnose } from "@/lib/clara";

export const dynamic = "force-dynamic";

/** Shows whether the server can reach the Clara news API, and which way. No content, no secrets. */
export async function GET() {
  return Response.json(await claraDiagnose(), { headers: { "cache-control": "no-store" } });
}
