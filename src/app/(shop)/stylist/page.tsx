import type { Metadata } from "next";
import { StylistChat } from "@/components/stylist-chat";

export const metadata: Metadata = { title: "AI Stylist" };

export default function StylistPage() {
  return <StylistChat />;
}
