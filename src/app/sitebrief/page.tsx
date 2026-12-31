import type { Metadata } from "next";
import SiteBriefApp from "@/components/SiteBriefApp";

export const metadata: Metadata = {
  title: "SiteBrief AI | NICKHILL WORKS",
  description:
    "Turn a business idea into a structured, developer-ready website brief through intelligent workflows.",
};

export default function SiteBriefPage() {
  return <SiteBriefApp />;
}