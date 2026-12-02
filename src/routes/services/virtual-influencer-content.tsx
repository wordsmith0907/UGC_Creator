import { createFileRoute } from "@tanstack/react-router";
import { PLATFORM_SERVICES } from "../../data/platform-services";
import { brandConfig } from "../../data/studio-config";
import { PlatformServiceLanding } from "../../components/PlatformServiceLanding";

const cfg = PLATFORM_SERVICES["virtual-influencer-content"]!;

export const Route = createFileRoute("/services/virtual-influencer-content")({
  head: () => ({
    meta: [
      { title: cfg.seo.title },
      { name: "description", content: cfg.seo.description },
      { property: "og:title", content: cfg.seo.ogTitle },
      { property: "og:description", content: cfg.seo.ogDescription },
      { property: "og:url", content: `${brandConfig.studioDomain}${cfg.slug}` },
      { property: "og:image", content: brandConfig.ogImagePlaceholder },
    ],
    links: [{ rel: "canonical", href: `${brandConfig.studioDomain}${cfg.slug}` }],
  }),
  component: () => <PlatformServiceLanding config={cfg} />,
});
