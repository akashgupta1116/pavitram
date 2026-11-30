import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { KitContents } from "@/components/products/KitContents";
import { ProductDetails } from "@/components/products/ProductDetails";
import { ProductGallery } from "@/components/products/ProductGallery";
import { ProductInfo } from "@/components/products/ProductInfo";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { getCategory } from "@/data/categories";
import { getAllProducts, getProductBySlug } from "@/lib/catalog";

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const description = `${product.description.slice(0, 150).trimEnd()}…`;
  const [image] = product.images;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} | ${siteConfig.name}`,
      description,
      url: `/products/${product.slug}`,
      images: [{ url: image.src, width: 1000, height: 1250, alt: image.alt }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const url = `${siteConfig.url}/products/${product.slug}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    image: product.images.map((image) => `${siteConfig.url}${image.src}`),
    category: category?.name,
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: siteConfig.currency,
      price: product.price,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", item: siteConfig.url },
      { name: "Shop", item: `${siteConfig.url}/shop` },
      { name: product.name, item: url },
    ].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  return (
    <>
      <Container className="pb-12 pt-6 md:pb-16 md:pt-8">
        <nav aria-label="Breadcrumb" className="mb-6 md:mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-earth">
                Home
              </Link>
            </li>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <li>
              <Link href="/shop" className="hover:text-earth">
                Shop
              </Link>
            </li>
            {category && (
              <>
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <li>
                  <Link href={`/shop?category=${category.slug}`} className="hover:text-earth">
                    {category.name}
                  </Link>
                </li>
              </>
            )}
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <li aria-current="page" className="text-charcoal">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.images} productName={product.name} />
          <ProductDetails product={product} />
        </div>
      </Container>

      <KitContents product={product} />
      <ProductInfo product={product} />
      <RelatedProducts product={product} />

      <JsonLd data={productJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
    </>
  );
}
