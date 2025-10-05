import Preloader from '@/components/include/Preloader';
import BlogDetail from '@/components/blog/BlogDetail';
import InnerBanner from '@/ui/InnerBanner';
import { API_URL, BASE_URL } from '@/utils/Global';
import React, { Suspense } from 'react'
import dynamic from 'next/dynamic';


// Dynamically import BlogDetail to ensure client-side rendering
const DynamicBlogDetail = dynamic(() => import('@/components/blog/BlogDetail'), {
    ssr: true,
    loading: () => <div className="container py-5"><div className="text-center">Loading product...</div></div>
});


// Generate Static Paths for SSG
export async function generateStaticParams() {
    try {
        const res = await fetch(`${API_URL}/blog`, { 
            next: { revalidate: 10 },
            headers: { Accept: "application/json" },
        });
        const resData = await res.json();
        const totalPages = resData?.blogs?.last_page || 1;

        console.log("Response Data:", resData); // Debugging line
        console.log("Total Blog Pages:", totalPages); // Debugging line

        let allblogs = [];

        for (let n = 1; n <= totalPages; n++) {
            const response = await fetch(`${API_URL}/blog?page=${n}`, {
                headers: { Accept: "application/json" },
            });
            if (!response.ok) throw new Error(`Failed to fetch page ${n}`);
            const data = await response.json();
            if (Array.isArray(data?.products?.data)) {
                allblogs = allblogs.concat(data.blogs.data);
            }
        }

        return allblogs.map((post) => ({
            slug: post.slug,
        }));
    } catch (error) {
        console.error("Error fetching static params:", error);
        return [];
    }
}


// Dynamic Metadata Generation
export async function generateMetadata({ params }) {
    const { slug } = await params;
    const response = await fetch(`${API_URL}/blog/${slug}`, { next: { revalidate: 10},
        headers: { Accept: "application/json" }
    });
    
    if (!response.ok) {
        return {
            title: "Blog Not Found",
            description: "The requested blog post does not exist.",
        };
    }
    const data = await response.json();
    const blog = data?.blog;

    return {
        title: "Apoorva Products | " + (blog?.seo_title || "Blog"),
        description: blog?.seo_description || "Read our latest blogs.",
        openGraph: {
            title: blog?.seo_title || "Apoorva Products - Blog",
            description: blog?.seo_description || "Read our latest blogs.",
            images: [`${BASE_URL}/${blog?.image}` || "/assets/images/default/blog.jpg"],
            type: "article",
            locale: "en_US",
            siteName: "Apoorva Products",
        },
        twitter: {
            card: "summary_large_image",
            title: blog?.seo_title || "Apoorva Products - Blog",
            description: blog?.seo_description || "Read our latest blogs.",
            images: [`${BASE_URL}/${blog?.image}` || "/assets/images/default/blog.jpg"],
        },
    };
}


export default async function page({params}) {
    const { slug } = await params;
    let blogs = [];
    let singleblog = {};
    try {
        const blogRes = await fetch(`${API_URL}/blog`,  { 
            next: { revalidate: 10},
            headers: { Accept: "application/json" }
        });
        const response = await fetch(`${API_URL}/blog/${slug}`,  { 
            next: { revalidate: 10},
            headers: { Accept: "application/json" }
        });

        // Check if response is valid JSON
        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            throw new Error("Invalid JSON response");
        }

        if (!response.ok) throw new Error("Failed to fetch blog metadata");

        const data = await blogRes.json();
        const singledata = await response.json();
        blogs = data?.blogs?.data;
        singleblog = singledata?.blog;

    } catch (error) {
        console.error(`Error fetching metadata for ${slug}:`, error);
        return {
            title: "Blog - Apoorva Products",
            description: "Read our latest blog posts.",
        };
    }
    
    return (
        <div>
            <InnerBanner title={singleblog.title}/>
            <Suspense fallback={<Preloader/>}>
                <BlogDetail blogs={blogs} singleBlog={singleblog}/>
            </Suspense>
        </div>
    )
}
