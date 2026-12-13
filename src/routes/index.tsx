import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { TOOL_MARKUP } from "@/components/print-tool/markup";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CNIC & Photo Print — scan, lay out and print ID cards" },
      {
        name: "description",
        content:
          "Lay out CNIC cards and photos on A4 or photo paper, clean them up with scanner-style enhance, and print at full quality.",
      },
      { property: "og:title", content: "CNIC & Photo Print" },
      {
        property: "og:description",
        content: "Scan-style clean-up, layouts for CNIC and photos, and print-ready pages.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    if (!document.getElementById("print-tool-script")) {
      const s = document.createElement("script");
      s.id = "print-tool-script";
      s.src = "/print-tool/tool.js";
      document.body.append(s);
    }
  }, []);

  return <div id="app" dangerouslySetInnerHTML={{ __html: TOOL_MARKUP }} />;
}
