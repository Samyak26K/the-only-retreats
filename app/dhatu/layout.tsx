import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Tridhatu Kosh",
  "Explore Dhatu, where handcrafted copper, brass and kansa forms honor India's enduring metalworking traditions.",
  "/dhatu",
);

export default function DhatuLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
