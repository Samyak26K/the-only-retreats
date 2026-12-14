import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

import { ProductCompliance } from "@/components/product-detail/ProductCompliance";
import { ProductComplianceHoney } from "@/components/product-detail/ProductComplianceHoney";
import { ProductHero } from "@/components/product-detail/ProductHero";
import { ProductInfoGrid } from "@/components/product-detail/ProductInfoGrid";
import { ProductJourney } from "@/components/product-detail/ProductJourney";
import { ProductRelatedProducts } from "@/components/product-detail/ProductRelatedProducts";
import { ProductWhyExists } from "@/components/product-detail/ProductWhyExists";
import { FooterSection } from "@/components/sections/Footer";
import { getProductBySlug } from "@/lib/content/product";
import { prisma } from "@/lib/prisma";
import { plainText, seoDescription, SITE_NAME, SITE_URL } from "@/lib/site";
import { getPublishedProductBySlug } from "@/lib/storefront/products";

export const dynamic = "force-static";
export const revalidate = 60;

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  try {
    const products = await prisma.product.findMany({
      where: {
        status: { in: ["ACTIVE", "SEASONAL"] },
        OR: [
          { brand: { in: ["Himalayan", "The Only Retreats"] } },
          { brand: null },
          { brand: "" },
        ],
      },
      select: { slug: true },
    });
    return products.map((product) => ({ slug: product.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product =
    (await getPublishedProductBySlug(slug)) ?? getProductBySlug(slug) ?? null;

  if (!product) {
    return {};
  }
  if (product.brand === "Dhatu") redirect(`/dhatu/products/${slug}`);
  if (product.brand === "Divya") redirect(`/divya/products/${slug}`);

  const description = seoDescription(
    product.story.body || product.tagline,
    `Discover ${product.name}, thoughtfully sourced by ${SITE_NAME}.`,
  );
  const image =
    product.media.find((item) => item.type === "image")?.src ??
    "/opengraph-image";
  const url = `${SITE_URL}/products/${product.slug}`;

  return {
    title: product.name,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: [image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product =
    (await getPublishedProductBySlug(slug)) ?? getProductBySlug(slug) ?? null;

  if (!product) {
    notFound();
  }
  if (product.brand === "Dhatu") redirect(`/dhatu/products/${slug}`);
  if (product.brand === "Divya") redirect(`/divya/products/${slug}`);

  const productDescription = seoDescription(
    plainText(product.story.body || product.tagline),
    `Discover ${product.name}, thoughtfully sourced by ${SITE_NAME}.`,
  );
  const productImages = product.media
    .filter((item) => item.type === "image")
    .map((item) => item.src);
  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: productDescription,
    image: productImages,
    sku: product.variants[0]?.sku ?? product.id,
    brand: { "@type": "Brand", name: product.brand || SITE_NAME },
    offers: product.variants.map((variant) => ({
      "@type": "Offer",
      sku: variant.sku,
      price: variant.price,
      priceCurrency: "INR",
      availability: variant.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: productUrl,
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  const showJourney =
    product.slug.includes("honey") ||
    product.slug.includes("ghee") ||
    product.name.toLowerCase().includes("honey") ||
    product.name.toLowerCase().includes("ghee");

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background animate-pulse">
          <div className="h-(--navbar-height-mobile) md:h-(--navbar-height-tablet) lg:h-(--navbar-height-desktop)" />
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-square rounded-2xl bg-surface" />
              <div className="space-y-4">
                <div className="h-4 bg-surface rounded w-1/3" />
                <div className="h-8 bg-surface rounded w-2/3" />
                <div className="h-4 bg-surface rounded w-1/2" />
                <div className="h-12 bg-surface rounded w-full mt-8" />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div id="page-top" />
        <ProductHero product={product} />
        <ProductWhyExists product={product} />
        {showJourney && <ProductJourney steps={product.originJourney} />}
        <ProductInfoGrid product={product} />
        <ProductCompliance product={product} />
        <ProductComplianceHoney product={product} />
        <Suspense fallback={<div className="py-16 border-t border-border" />}>
          <ProductRelatedProducts product={product} />
        </Suspense>
        <FooterSection />
      </>
    </Suspense>
  );
}
