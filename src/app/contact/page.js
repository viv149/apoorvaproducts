import Preloader from '@/components/include/Preloader';
import ContactPage from '@/components/contact/ContactPage';
import InnerBanner from '@/ui/InnerBanner';
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import React, { Suspense } from 'react'


export async function generateMetadata() {
    try {
        const response = await fetch(`${API_URL}/contact-us`, { 
            next: { revalidate: 60 },
            headers: { Accept: "application/json" }
        });
        const websiteResponse = await fetch(`${API_URL}/website-setup`, { 
            next: { revalidate: 10 },
            headers: { Accept: "application/json" }
        });
        const data = await response.json();
        const websiteData = await websiteResponse.json();

        const openGraphImage = `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`;

        return {
            title: `Apoorva Products | ${data?.seoSetting?.page_name || "Contact Us"}`,
            description: data?.seoSetting?.seo_description || "Get in touch with Apoorva Products. Contact us for any inquiries or support.",
            openGraph: {
                title: data?.seoSetting?.seo_title || "Apoorva Products - Contact Us",
                description: data?.seoSetting?.seo_description || "Get in touch with Apoorva Products. Contact us for any inquiries or support.",
                images: [openGraphImage],
                type: "website",
                locale: "en_US",
                siteName: "Apoorva Products",
            },
            twitter: {
                card: "summary_large_image",
                title: data?.seoSetting?.seo_title || "Apoorva Products - Contact Us",
                description: data?.seoSetting?.seo_description || "Get in touch with Apoorva Products. Contact us for any inquiries or support.",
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
    let contact = {};
    try{
        const response = await fetch(`${API_URL}/contact-us`, { 
            next: { revalidate: 10 },
            headers: { Accept: "application/json" }
        });
        
        if (!response.ok) {
            throw new Error(`Failed to fetch contact data: ${response.status}`);
        }
        
        const data = await response.json();
        contact = data?.contact || {};

    }catch(error){
        console.error("Error fetching contact data:", error);
        // Provide fallback contact data
        contact = {
            title: "Contact Us",
            description: "Get in touch with us",
            email: "contact@apoorvaproducts.com",
            phone: "+91-9999999999",
            address: "Your Address Here"
        };
    }

    return (
        <React.Fragment>
            <InnerBanner title={contact?.title || "Contact Us"}/>
            <Suspense fallback={<Preloader/>}>
                <ContactPage contact={contact}/>
            </Suspense>
        </React.Fragment>
    )
}
