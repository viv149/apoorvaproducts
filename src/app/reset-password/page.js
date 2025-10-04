import ResetPassword from '@/components/authentication/ResetPassword';
import InnerBanner from '@/ui/InnerBanner'
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import React from 'react'


async function fetchHomepageSeo() {
    try {
        const websiteResponse = await fetch(`${API_URL}/website-setup`,{ 
            next: { revalidate: 10 },
            headers: { Accept: "application/json" },
        }); // Revalidates every 60 seconds
        const websiteData = await websiteResponse.json();
    
        return {
            title: "Reset password",
            description: "Apoorva Products - Quality products for your needs. Explore our range of premium products today!",
            openGraphImage:
            `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`, // Ensure absolute URL
            seoTitle: "Apoorva Products | Reset password",
        };
    } catch (error) {
        console.error("Error fetching SEO data:", error);
        return {
            title: "Error",
            description: "Failed to fetch SEO details.",
        };
    }
}


const seo = await fetchHomepageSeo();

export const metadata = {
    title: "Apoorva Products | " + seo.title,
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

export default function page() {

    return (
        <React.Fragment>
            <InnerBanner title="Verify" />
            <ResetPassword/>
        </React.Fragment>
    )
}
