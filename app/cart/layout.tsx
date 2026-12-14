import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "Shopping Cart",
  "Review the products in your cart before continuing to checkout with The Only Retreats.",
  "/cart",
);

export default function CartLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
