import type { MetadataRoute } from "next";

import { APP_DESCRIPTION, APP_NAME, brandAssets } from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: APP_NAME,
    short_name: APP_NAME,
    description: APP_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#F7F4FF",
    theme_color: "#5B32C4",
    icons: [
      {
        src: brandAssets.icon,
        sizes: "256x256",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
