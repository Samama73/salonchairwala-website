import type { MetadataRoute } from "next";
import { categoryList, slugifyCategory, allProducts } from "@/lib/productData";
import { blogPosts } from "@/lib/blogData";

export const dynamic = "force-static";

const LAST_UPDATED = new Date("2026-11-18");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.salonchairwala.com";

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: LAST_UPDATED, priority: 1 },
    { url: `${baseUrl}/categories/`, lastModified: LAST_UPDATED, priority: 0.9 },
    { url: `${baseUrl}/setups/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/readytomove/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/blog/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/salon-furniture-mumbai/`, lastModified: LAST_UPDATED, priority: 0.9 },
    { url: `${baseUrl}/salon-furniture-bangalore/`, lastModified: LAST_UPDATED, priority: 0.9 },
    { url: `${baseUrl}/salon-furniture-hyderabad/`, lastModified: LAST_UPDATED, priority: 0.9 },
    { url: `${baseUrl}/salon-furniture-kerala/`, lastModified: LAST_UPDATED, priority: 0.9 },
    { url: `${baseUrl}/salon-furniture-pune/`, lastModified: LAST_UPDATED, priority: 0.9 },
    { url: `${baseUrl}/kochi/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/trivandrum/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/thrissur/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/kozhikode/`, lastModified: LAST_UPDATED, priority: 0.8 },
    { url: `${baseUrl}/about/`, lastModified: LAST_UPDATED, priority: 0.6 },
    { url: `${baseUrl}/contact/`, lastModified: LAST_UPDATED, priority: 0.6 },
  ];

  // Category pages
  const categoryPages: MetadataRoute.Sitemap = categoryList.map((category) => ({
    url: `${baseUrl}/categories/${slugifyCategory(category)}/`,
    lastModified: LAST_UPDATED,
    priority: 0.9,
  }));

  // Product pages
  const productPages: MetadataRoute.Sitemap = allProducts.map((p) => ({
    url: `${baseUrl}/products/${p.name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}/`,
    lastModified: LAST_UPDATED,
    priority: 0.7,
  }));

  // Blog posts
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.publishedDate),
    priority: 0.7,
  }));

  // Combine all sitemap entries
  return [...staticPages, ...categoryPages, ...productPages, ...blogPages];
}