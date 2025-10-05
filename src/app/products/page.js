import ProductsByCategory from '@/components/product/ProductPage';
import InnerBanner from '@/ui/InnerBanner';
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import React from 'react'

async function fetchProductpageSeo() {
    try {
        const res = await fetch(`${API_URL}/product`, {
            next: { revalidate: 10},
            headers: { Accept: "application/json" },
        });
        const websiteResponse = await fetch(`${API_URL}/website-setup`, {
            next: { revalidate: 10},
            headers: { Accept: "application/json" },
        });
        const data = await res.json();
        const websiteData = await websiteResponse.json();

        if (!data?.seoSetting) {
            return {
                page_name: "Default Title",
                seo_description: "Default Description",
                seo_title: "Default SEO Title",
            };
        }
        return {
            title: data?.seoSetting?.page_name || "Default Title",
            description: data?.seoSetting?.seo_description || "Default Description",
            openGraphImage:
            `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`, // Ensure absolute URL
            seoTitle: data?.seoSetting?.seo_title || "Default SEO Title",
        };
    } catch (error) {
        console.error("Error fetching SEO data:", error);
        return {
            title: "Error",
            description: "Failed to fetch SEO details.",
        };
    }
}

const seo = await fetchProductpageSeo();

export const metadata = {
    title: "Apoorva Products | " +  seo.title,
    description: seo.description,
    openGraph: {
        title: seo.seoTitle,
        description: seo.description,
        images: [seo.openGraphImage],
        type: "website",
        locale: "en_US",
        siteName: "Apoorva Products",
    },
    twitter: {
        card: "summary_large_image",
        title: seo.seoTitle,
        description: seo.description,
        images: [seo.openGraphImage],
    },
};


export async function generateStaticParams() {
    try {
        const res = await fetch(`${API_URL}/product?page=${page}`,  { 
            next: { revalidate: 10},
            headers: { Accept: "application/json" },
        }); // Fetch first page to get total count
        const data = await res.json();
        const totalPages = data?.products?.last_page || 1; // Get total pages dynamically

        return Array.from({ length: totalPages }, (_, index) => ({
            page: (index + 1).toString(),
        }));
    } catch (error) {
        console.error("Error fetching total pages:", error);
        return [{ page: "1" }]; // Default to page 1 if fetch fails
    }
}



export default async function page({searchParams}) {
    const params = await searchParams;
    const currentPage = parseInt(params?.page) || 1;
    let productsData = {};
    let categoriesData = {};
    let rawData = {};
    try {
        const res = await fetch(`${API_URL}/product?page=${currentPage}`, { 
            next: { revalidate: 10},
            headers: { Accept: "application/json" },
        });
        const data = await res.json();
        categoriesData = data?.categories ;
        productsData = data?.products;
        rawData = data;
    } catch (error) {
        console.error("Error fetching products:", error);
    }
    return (
        <React.Fragment>
            <InnerBanner title={seo?.title}/>
            <ProductsByCategory data={rawData} categories={categoriesData} products={productsData} />
        </React.Fragment>
    )
}
