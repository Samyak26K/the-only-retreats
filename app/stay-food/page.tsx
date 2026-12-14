import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/site";

export default function StayFoodPage() {
  redirect("/");
}

export const metadata = pageMetadata(
  "Stay and Food",
  "Discover Himalayan hospitality, local food traditions and the landscapes that shape The Only Retreats.",
  "/stay-food",
);
