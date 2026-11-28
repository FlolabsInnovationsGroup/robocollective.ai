import type { Metadata } from "next";

import { pageMetadata, SITE_NAME } from "@/lib/seo";

// Server layout so the client-rendered /blog index can have its own metadata.
// Post pages override this with generateMetadata.
const blogMetadata = pageMetadata({
  title: "Robotics Guides & Insights Blog",
  description:
    "Stories, lessons, and proof points from the RoboCollective.ai team on restaurant automation, robot rentals for events, and more.",
  path: "/blog",
});

export const metadata: Metadata = {
  ...blogMetadata,
  // Keep the brand template for post pages nested under this layout.
  title: { default: "Robotics Guides & Insights Blog", template: `%s | ${SITE_NAME}` },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
