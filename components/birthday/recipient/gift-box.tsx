import { GiftBox3D, giftWrapForTheme, type GiftWrap } from "@/components/gift/gift-box-3d";

export function GiftBox({
  open,
  reduced,
  themeSlug,
  wrap,
}: {
  open: boolean;
  reduced: boolean;
  themeSlug?: string | null;
  wrap?: GiftWrap;
}) {
  return <GiftBox3D open={open} reduced={reduced} compact wrap={wrap ?? giftWrapForTheme(themeSlug)} />;
}
