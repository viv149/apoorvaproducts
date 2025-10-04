import Preloader from '@/components/include/Preloader';
import InnerBanner from '@/ui/InnerBanner';
import { API_URL, BASE_URL, WEB_URL } from '@/utils/Global';
import Image from 'next/image';
import Link from 'next/link';
import React, { Suspense } from 'react';
import { Col, Container, Row } from 'react-bootstrap';


// Generate Metadata Dynamically
export async function fetchBlogPageSeo() {
    const response = await fetch(`${API_URL}/blog`, { 
        next: { revalidate: 10},
        headers: { Accept: "application/json" }
    });
    const websiteResponse = await fetch(`${API_URL}/website-setup`, { 
        next: { revalidate: 10},
        headers: { Accept: "application/json" }
    });
    const data = await response.json();
    const websiteData = await websiteResponse.json();

    if (!data?.seoSetting) {
        return {
            title: "Seo Not Found",
            description: "The requested Seo data does not exist.",
        };
    }
    return {
        title: data?.seoSetting?.page_name || "Default Title",
        description: data?.seoSetting?.seo_description || "Default Description",
        openGraphImage:
            `${BASE_URL}/${websiteData?.setting?.logo}` || `${WEB_URL}/assets/images/apoorva_logo.png`, // Ensure absolute URL
            seoTitle: data?.seoSetting?.seo_title || "Default SEO Title",
        };
}


const seo = await fetchBlogPageSeo();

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
        return null;
    }

    return (
        <React.Fragment>
            <InnerBanner title="Blog" />

            <Suspense fallback={<Preloader />}>
                <div className="blog-grid-main">
                    <Container>
                        <Row>
                            {
                                blogs?.data?.map((data, index) => (
                                    <Col key={`blog-${index}`} xl="4" md="6" sm="12">
                                        <div className="blog-article-item">
                                            <div className="article-thumb">
                                                <Link href={`/blog/${data.slug}`}>
                                                    <Image
                                                        className="lazyload"
                                                        data-src={`${BASE_URL}/${data.image}`}
                                                        src={`${BASE_URL}/${data.image}`}
                                                        alt={data.title || "Blog image"}
                                                        width={400}
                                                        height={300}
                                                        priority={true}
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    />
                                                </Link>
                                                <div className="article-label">
                                                    <Link href={`/products/category/${data.category.id}`} className="tf-btn btn-sm radius-3 btn-fill animate-hover-btn">{data.category.name}</Link>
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
                            }
                        </Row>
                    </Container>
                </div>
            </Suspense>
        </React.Fragment>
    );
}
