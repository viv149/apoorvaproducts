import BreadCrumb from '@/ui/BreadCrumb';
import { API_URL, BASE_URL } from '@/utils/Global';
import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

// Dynamically import ProductDetail to ensure client-side rendering
const ProductDetail = dynamic(() => import('@/components/product/productDetails'), {
    ssr: true,
    loading: () => <div className="container py-5"><div className="text-center">Loading product...</div></div>
});

// Generate Static Paths for SSG
export async function generateStaticParams() {
    try {
        const res = await fetch(`${API_URL}/product?page=1`, { 
            next: { revalidate: 10 },
            headers: { Accept: "application/json" },
        });
        const resData = await res.json();
        const totalPages = resData?.products?.last_page || 1;

        let allProducts = [];

        for (let n = 1; n <= totalPages; n++) {
            const response = await fetch(`${API_URL}/product?page=${n}`, {
                headers: { Accept: "application/json" },
            });
            if (!response.ok) throw new Error(`Failed to fetch page ${n}`);
            const data = await response.json();
            if (Array.isArray(data?.products?.data)) {
                allProducts = allProducts.concat(data.products.data);
            }
        }

        return allProducts.map((post) => ({
            slug: post.slug,
        }));
    } catch (error) {
        console.error("Error fetching static params:", error);
        return [];
    }
}

// Fetch Metadata for Each Product
async function fetchProductsMetadata(slug) {
    try {
        const response = await fetch(`${API_URL}/product/${slug}`, {
            next: { revalidate: 60 }, // this works inside App Router only
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(10000) // 10 second timeout
        });
        
        // Check if response is valid JSON
        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            throw new Error("Invalid JSON response");
        }
        
        if (!response.ok) throw new Error("Failed to fetch product metadata");
        
        const data = await response.json();
        const product = data?.product;

        return {
            metadataBase: new URL(BASE_URL),
            title: "Apoorva Products | " + (product?.seo_title || "Product"),
            description: product?.seo_description || "Discover our latest products.",
                openGraph: {
                    title: product?.seo_title || "Apoorva Products - Product",
                    description: product?.seo_description || "Discover our latest products.",
                    images: [`${BASE_URL}/${product?.thumb_image}` || "/assets/images/default/product.jpg"],
                    type: "website",
                    locale: "en_US",
                    siteName: "Apoorva Products",
                },
            twitter: {
                card: "summary_large_image",
                title: product?.seo_title || "Apoorva Products - Product",
                description: product?.seo_description || "Discover our latest products.",
                images: [`${BASE_URL}/${product?.thumb_image}` || "/assets/images/default/product.jpg"],
            },
        };
    } catch (error) {
        console.error(`Error fetching metadata for ${slug}:`, error);
        return {
            title: "Apoorva Products",
            description: "Discover our latest products.",
            openGraph: {
                images: ["/assets/images/default/product.jpg"],
                title: "Apoorva Products",
            },
        };
    }
}

// Generate Metadata for the Page
export async function generateMetadata({ params }, parent) {
    const { slug } = await params;
    const metadata = await fetchProductsMetadata(slug);
    const previousImages = (await parent).openGraph?.images || [];

    return {
        ...metadata,
        openGraph: {
            ...metadata.openGraph,
            images: [...previousImages, ...(metadata.openGraph?.images || [])],
        },
    };
}

export default async function Page({ params }) {
    try {
        const { slug } = await params;

        const response = await fetch(`${API_URL}/product/${slug}`, {
            headers: { Accept: "application/json" },
            next: { revalidate: 60 },
            signal: AbortSignal.timeout(10000) // 10 second timeout
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch product: ${response.status}`);
        }

        const prodData = await response.json();

        if (!prodData || !prodData.product) {
            return (
                <div className="container py-5">
                    <div className="text-center">
                        <h1>Product Not Found</h1>
                        <p>The product you&apos;re looking for doesn&apos;t exist.</p>
                        <Link href="/products" className="btn btn-primary">
                            Browse Products
                        </Link>
                    </div>
                </div>
            );
        }

        return (
            <React.Fragment>
                <BreadCrumb title={prodData.product?.short_name || "Product"} />
                <ProductDetail data={prodData} gallery={prodData?.gallery || prodData?.gellery} />
            </React.Fragment>
        );
    } catch (error) {
        console.error("Error in product page:", error);
        return (
            <div className="container py-5">
                <div className="text-center">
                    <h1>Error Loading Product</h1>
                    <p>There was an error loading the product. Please try again later.</p>
                    <Link href="/products" className="btn btn-primary">
                        Browse Products
                    </Link>
                </div>
            </div>
        );
    }
}
