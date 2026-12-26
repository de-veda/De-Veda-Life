import type { Metadata } from "next";
import OrdersList from "@/components/OrdersList";

export const metadata: Metadata = { title: "Your orders", robots: { index: false } };

export default function Page() {
  return <OrdersList />;
}
