import { relayMedia } from "@/shared/lib/relayMedia";

export async function GET(_request: Request, { params }: RouteContext<"/media/public/[...key]">) {
  return relayMedia((await params).key.join("/"));
}
