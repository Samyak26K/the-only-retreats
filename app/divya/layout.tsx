import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Divya",
  "Discover Divya by The Only Retreats: sacred wellness offerings inspired by Vedic tradition and living rituals.",
  "/divya",
);

export default function DivyaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
