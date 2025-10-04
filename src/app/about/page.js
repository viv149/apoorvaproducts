import AboutPage from '@/components/about/AboutPage';
import InnerBanner from '@/ui/InnerBanner';
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import React from 'react'

// app/about/page.tsx or /about/page.js

export async function generateMetadata() {
    try {
        const response = await fetch(`${API_URL}/about-us`, { 
            next: { revalidate: 60 },
            headers: { Accept: "application/json" }
        });
        const websiteResponse = await fetch(`${API_URL}/website-setup`, { 
            next: { revalidate: 60 },
            headers: { Accept: "application/json" }
        });
        const data = await response.json();
        const websiteData = await websiteResponse.json();

        const openGraphImage = `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`;

        return {
            title: `Apoorva Products | ${data?.seoSetting?.page_name || "About"}`,
            description: data?.seoSetting?.seo_description || "Learn more about Apoorva Products and our commitment to quality.",
            openGraph: {
                title: data?.seoSetting?.seo_title || "Apoorva Products - About Us",
                description: data?.seoSetting?.seo_description || "Learn more about Apoorva Products and our commitment to quality.",
                images: [openGraphImage],
                type: "website",
                locale: "en_US",
                siteName: "Apoorva Products",
            },
            twitter: {
                card: "summary_large_image",
                title: data?.seoSetting?.seo_title || "Apoorva Products - About Us",
                description: data?.seoSetting?.seo_description || "Learn more about Apoorva Products and our commitment to quality.",
                images: [openGraphImage],
            },
        };
    } catch (error) {
        console.error("Error fetching metadata:", error);
        return {
            title: "Apoorva Products | About",
            description: "Default Description",
        };
    }
}



export default async function page() {
    let data = {};
    try {
        const response = await fetch(`${API_URL}/about-us`, { 
            next: { revalidate: 60 },
            headers: { Accept: "application/json" }
        });
        
        if (!response.ok) {
            throw new Error(`Failed to fetch about page data: ${response.status}`);
        }
        
        data = await response.json();
    } catch (error) {
        console.error("Error fetching about page data:", error);
        // Return a fallback page instead of null
        return (
            <React.Fragment>
                <InnerBanner title="About us"/>
                <div className="container py-5">
                    <div className="text-center">
                        <h1>About Us</h1>
                        <p>We are temporarily unable to load our about page. Please try again later.</p>
                    </div>
                </div>
            </React.Fragment>
        );
    }

    return (
        <React.Fragment>
            <InnerBanner title="About us"/>
            <AboutPage aboutUs={data?.aboutUs || {}} />
        </React.Fragment>
    )
}
