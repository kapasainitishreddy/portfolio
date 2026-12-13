import type { Metadata, Viewport } from "next";
import "../portfolio-v4.css";
import PortfolioV4 from "@/components/portfolio/PortfolioV4";

export const metadata: Metadata = {
  title: "Retro portfolio",
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#c0c0c0" };

export default function RetroPage() {
  return <PortfolioV4 />;
}
