import Preloader from '@/components/include/Preloader';
import InnerBanner from '@/ui/InnerBanner';
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import Image from 'next/image';
import Link from 'next/link';
import React, { Suspense } from 'react';
import { Col, Container, Row } from 'react-bootstrap';

// Function to fetch blog page SEO data (keep this as is)
export async function fetchBlogPageSeo() {
    const response = await fetch(`${API_URL}/blog`, {
        next: { revalidate: 10 },
        headers: { Accept: "application/json" }
    });
    const websiteResponse = await fetch(`${API_URL}/website-setup`, {
        next: { revalidate: 10 },
        headers: { Accept: "application/json" }
    });
    const data = await response.json();
    const websiteData = await websiteResponse.json();

    if (!data?.seoSetting) {
        return {
            page_name: "Seo Not Found", // Renamed to match the key from API response
            seo_description: "The requested Seo data does not exist.", // Renamed
            seo_title: "Seo Not Found", // Renamed
            openGraphImage: `${WEB_URL}/assets/images/apoorva_logo.png`, // Fallback for image
        };
    }
    return {
        page_name: data.seoSetting.page_name || "Apoorva Products - Blog",
        seo_description: data.seoSetting.seo_description || "Read our latest blogs.",
        seo_title: data.seoSetting.seo_title || "Apoorva Products - Blog",
        openGraphImage:
            `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`, // Ensure absolute URL
    };
}


// NEW: Define generateMetadata async function
export async function generateMetadata() {
    const seo = await fetchBlogPageSeo();
    
    return {
        title: "Apoorva Products | " + seo.page_name, // Use seo.page_name
        description: seo.seo_description,
        openGraph: {
            title: seo.seo_title,
            description: seo.seo_description,
            images: [seo.openGraphImage],
            type: "website",
            locale: "en_US",
            siteName: "Apoorva Products",
        },
        twitter: {
            card: "summary_large_image",
            title: seo.seo_title,
            description: seo.seo_description,
            images: [seo.openGraphImage],
        },
    };
}


// Main Page Component
export default async function Page() {
    let blogs = {};
    try {
        const response = await fetch(`${API_URL}/blog`, {
            next: { revalidate: 10 },
            headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Failed to fetch blog list");
        const data = await response.json();
        blogs = data?.blogs;
    } catch (error) {
        console.error("Error fetching blog list:", error);
        // You might want to display an error message on the page or a fallback UI
        return <p>Error loading blog posts. Please try again later.</p>;
    }

    return (
        <React.Fragment>
            <InnerBanner title="Blog" />

            {/* Note: Suspense fallback is for client-side hydration or for components inside that fetch data.
                       For initial data fetching in RSC (like `blogs` here), the component won't render
                       until the data is available. If `blogs` could be large, consider breaking it into a separate
                       server component that you can wrap with <Suspense /> if needed, but for simple fetches
                       like this, it's often not needed around the entire page content. */}
            <Suspense fallback={<Preloader />}>
                <div className="blog-grid-main">
                    <Container>
                        <Row>
                            {
                                blogs?.data?.length > 0 ? ( // Check if data exists before mapping
                                    blogs.data.map((data, index) => (
                                        <Col key={`blog-${index}`} xl="4" md="6" sm="12">
                                            <div className="blog-article-item">
                                                <div className="article-thumb">
                                                    <Link href={`/blog/${data.slug}`}>
                                                        <Image
                                                            className="lazyload" // `lazyload` is typically for a JS library, Next.js Image component handles lazy loading by default
                                                            // data-src={`${BASE_URL}/${data.image}`} // `data-src` is not needed with Next.js Image component
                                                            src={`${BASE_URL}/${data.image}`}
                                                            alt={data.title || "Blog image"}
                                                            width={400}
                                                            height={300}
                                                            priority={index < 3} // Prioritize first few images
                                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                        />
                                                    </Link>
                                                    <div className="article-label">
                                                        <Link href={`/products/category/${data.category.id}`} className="tf-btn btn-sm radius-3 btn-fill animate-hover-btn">
                                                            {data.category.name}
                                                        </Link>
                                                    </div>
                                                </div>
                                                <div className="article-content">
                                                    <div className="article-title">
                                                        <Link href={`/blog/${data.slug}`}>{data.title}</Link>
                                                    </div>
                                                    <div className="article-btn">
                                                        <Link href={`/blog/${data.slug}`} className="tf-btn btn-line fw-6">
                                                            Read more<i className="icon icon-arrow1-top-left"></i>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    ))
                                ) : (
                                    <Col className="text-center py-5">
                                        <p>No blog posts found.</p>
                                    </Col>
                                )
                            }
                        </Row>
                    </Container>
                </div>
            </Suspense>
        </React.Fragment>
    );
}