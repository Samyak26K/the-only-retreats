import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Order Confirmation",
  "View confirmation and details for your The Only Retreats order.",
  "/checkout/confirmation",
);

export default function OrderConfirmationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
