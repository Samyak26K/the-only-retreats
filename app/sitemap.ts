import { MetadataRoute } from "next";

import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";
import { valleys } from "@/lib/content/valleys";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, articles] = await Promise.all([
    prisma.product.findMany({
      where: { status: "ACTIVE" },
      select: { slug: true, updatedAt: true, brand: true },
    }),
    prisma.article.findMany({
      where: { status: "PUBLISHED" },
      select: { slug: true, updatedAt: true },
    }),
  ]);

  const staticPaths = [
    "/",
    "/products",
    "/dhatu",
    "/dhatu/products",
    "/divya",
    "/divya/products",
    "/articles",
    "/our-story",
    "/privacy",
    "/terms",
    "/returns",
    "/shipping",
    "/cancellation",
    "/cookies",
    ...valleys.map((valley) => `/valleys/${valley.slug}`),
  ];

  const staticPages: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.6,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => {
    const brandPath =
      product.brand === "Dhatu"
        ? "/dhatu/products"
        : product.brand === "Divya"
          ? "/divya/products"
          : "/products";

    return {
      url: `${SITE_URL}${brandPath}/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...productPages, ...articlePages];
}
