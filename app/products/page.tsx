import JsonLd from "@/components/JsonLd";
import Range from "@/components/Range";
import { breadcrumbs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "All Products: Ayurvedic Juice, Shilajit and Hair Oil | DÉ VEDA",
  description: "See every DÉ VEDA product: three seabuckthorn juices, Himalayan shilajit drops and gummies, and a hair oil of thirty Ayurvedic ingredients.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbs([["Products", "/products"]])]} />
      <Range as="h1" />
    </>
  );
}
