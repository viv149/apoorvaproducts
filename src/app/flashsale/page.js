import FlashSale from '@/components/flashsale/FlashSale'
import InnerBanner from '@/ui/InnerBanner'
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import axios from 'axios';
import React from 'react'


async function fetchHomepageSeo() {
  try {
    // Add delay to prevent rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const res = await axios.get(`${API_URL}/flash-sale`, { 
      timeout: 10000, // 10 second timeout
      headers: { Accept: "application/json" },
    });

    // Add delay between requests
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const websiteResponse = await fetch(`${API_URL}/website-setup`,{ 
      next: { revalidate: 10 },
      headers: { Accept: "application/json" },
    });

    if (!websiteResponse.ok) {
      throw new Error(`Website setup fetch failed: ${websiteResponse.status}`);
    }

    const data = await res.data;
    const websiteData = await websiteResponse.json();

    return {
      title: data?.seoSetting?.page_name || "Flash Sale",
      description: data?.seoSetting?.seo_description || "Discover amazing flash sale deals at Apoorva Products.",
      openGraphImage: `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`,
      seoTitle: data?.seoSetting?.seo_title || "Flash Sale - Apoorva Products",
    };
  } catch (error) {
      console.error("Error fetching SEO data:", error);
      return {
          title: "Flash Sale",
          description: "Discover amazing flash sale deals at Apoorva Products.",
          openGraphImage: `${WEB_URL}/assets/images/apoorva_logo.png`,
          seoTitle: "Flash Sale - Apoorva Products",
      };
  }
}


const seo = await fetchHomepageSeo();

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

export default async function page() {
    try {
        return (
            <React.Fragment>
                <InnerBanner title="Flash Sale"/>
                <FlashSale/>
            </React.Fragment>
        )
    } catch (error) {
        console.error("Error in flash sale page:", error);
        return (
            <React.Fragment>
                <InnerBanner title="Flash Sale"/>
                <div className="container py-5">
                    <div className="text-center">
                        <h1>Flash Sale</h1>
                        <p>Flash sale is currently unavailable. Please check back later.</p>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}
