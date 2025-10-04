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


export default async function page({params}) {
    const { id } = await params;    
    let productsData = {};
    let categoriesData = {};
    try {
        const response = await fetch(`${API_URL}/product`, { 
            cache: "no-store",
            headers: { Accept: "application/json" },
        });
        const catResponse = await fetch(`${API_URL}/product-by-category/${id}`, { 
            next: {revalidate: 0},
            headers: { Accept: "application/json" },
        });
        const data = await response.json();
        const catData = await catResponse.json();
        categoriesData = data?.categories;
        productsData = catData?.products;
    } catch (error) {
        console.error("Error fetching products:", error);
    }

    return (
        <React.Fragment>
            <InnerBanner title={seo?.title}/>
            <ProductsByCategory categories={categoriesData} products={productsData} />
        </React.Fragment>
    )
}

