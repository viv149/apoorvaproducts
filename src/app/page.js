import Campaign from "@/components/home/Campaign";
import Categories from "@/components/home/Categories";
import FlashSale from "@/components/home/FlashSale";
import HotDeal from "@/components/home/HotDeal";
import IconBox from "@/components/home/IconBox";
import Seller from "@/components/home/Seller";
import Slider from "@/components/home/Slider";
import Testimonial from "@/components/home/Testimonial";
import Brands from "@/ui/Brands";
import { API_URL, BASE_URL, WEB_URL } from "@/utils/Global";
import axios from "axios";
import React from "react";

async function fetchHomepageSeo() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/api`, {
      next: { revalidate: 10 },
      headers: { Accept: "application/json" },
    });

    const websiteResponse = await fetch(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/api/website-setup`,{ 
      next: { revalidate: 10 },
      headers: { Accept: "application/json" }
    }); // Revalidates every 60 seconds

    const data = await res.json();
    const websiteData = await websiteResponse.json();
    
    return {
      title: data?.seoSetting?.page_name || "Default Title",
      description: data?.seoSetting?.seo_description || "Default Description",
      openGraphImage:
        `${process.env.NEXT_PUBLIC_APP_BASE_URL}/${websiteData?.setting?.logo}` || `${process.env.NEXT_PUBLIC_APP_PRODUCTION_URL}/assets/images/apoorva_logo.png`, // Ensure absolute URL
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

export default async function Home() {
  let data = {};
  try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/api`, { 
        next: { revalidate: 10 },
        headers: { Accept: "application/json" }
      });
      data = await response.json();
  } catch (error) {
      console.error("Error fetching home data:", error);
      return null;
  }
  if (!data) return <p>Failed to load data.</p>;
  const banners = {
    bannerOne:  data.banner_one,
    bannerTwo:  data.banner_two,
    bannerThree:  data.banner_three,
    bannerFour:  data.banner_four,
  }

  console.log("Blog ", data.brandVisibility, data.brands);
  return (
    <React.Fragment>
      { data?.sliderVisibility ? <Slider sliders={data?.sliders}/>:<></> }
      <HotDeal title="New Arrivals"/>
      { data?.flashSale?.status !== 0 ? <FlashSale sale={data?.flashSale}/> : <></> }
      <Categories homepageCategories={data?.homepage_categories}/>
      <Campaign banners={banners}/>
      { data?.bestProductVisibility?<Seller title="Best Products" bestProducts={data?.bestProducts} />:<></> }
      <Testimonial/>
      <IconBox/>
      { data?.brandVisibility ? <Brands brands={data?.brands} />:<>{null}</> }
    </React.Fragment>
  );
}

