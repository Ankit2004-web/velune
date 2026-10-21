import type { PartyAsset } from "@/lib/validation/party";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AssetCard({ asset }: { asset: PartyAsset }) {
  return (
    <Card>
      <Badge>{asset.group}</Badge>
      <h3 className="mt-3 font-semibold text-violet-900">{asset.name}</h3>
      <p className="mt-1 text-sm text-[#6B6280]">{asset.interaction}</p>
    </Card>
  );
}
