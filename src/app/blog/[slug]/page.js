import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import Preloader from "@/components/include/Preloader";
import InnerBanner from "@/ui/InnerBanner";
import { API_URL, BASE_URL } from "@/utils/Global";

// ✅ Dynamically import BlogDetail for better client rendering
const BlogDetail = dynamic(() => import("@/components/blog/BlogDetail"), {
    ssr: true,
    loading: () => (
        <div className="container py-5">
            <div className="text-center">Loading blog...</div>
        </div>
    ),
});

// ✅ Generate static paths for SSG (like product slug)
export async function generateStaticParams() {
    try {
        const res = await fetch(`${API_URL}/blog`, {
            next: { revalidate: 10 },
            headers: { Accept: "application/json" },
        });
        const resData = await res.json();
        const totalPages = resData?.blogs?.last_page || 1;

        let allBlogs = [];

        for (let n = 1; n <= totalPages; n++) {
            const response = await fetch(`${process.env.NEXT_PUBLIC_APP_API_URL}/blog?page=${n}`, {
                headers: { Accept: "application/json" },
            });
            if (!response.ok) throw new Error(`Failed to fetch page ${n}`);
            const data = await response.json();

            if (Array.isArray(data?.blogs?.data)) {
                allBlogs = allBlogs.concat(data.blogs.data);
            }
        }

        return allBlogs.map((post) => ({
            slug: post.slug,
        }));
    } catch (error) {
        console.error("Error fetching static params:", error);
        return [];
    }
}

// ✅ Fetch metadata for each blog slug (like product SEO)
async function fetchBlogMetadata(slug) {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_APP_API_URL}/blog/${slug}`, {
            next: { revalidate: 60 },
            headers: { Accept: "application/json" },
            signal: AbortSignal.timeout(10000),
        });

        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            throw new Error("Invalid JSON response");
        }

        if (!response.ok) throw new Error("Failed to fetch blog metadata");

        const data = await response.json();
        const blog = data?.blog;

        const image = blog?.image
        ? `${BASE_URL}/${blog.image}`
        : "/assets/images/default/blog.jpg";

        return {
            metadataBase: new URL(BASE_URL),
            title: "Apoorva Products | " + (blog?.seo_title || blog?.title || "Blog"),
            description:
                blog?.seo_description ||
                blog?.short_description ||
                "Read our latest blogs.",
            openGraph: {
                title: blog?.seo_title || blog?.title || "Apoorva Products - Blog",
                description:
                blog?.seo_description ||
                blog?.short_description ||
                "Read our latest blogs.",
                images: [image],
                type: "article",
                locale: "en_US",
                siteName: "Apoorva Products",
            },
            twitter: {
                card: "summary_large_image",
                title: blog?.seo_title || blog?.title || "Apoorva Products - Blog",
                description:
                blog?.seo_description ||
                blog?.short_description ||
                "Read our latest blogs.",
                images: [image],
            },
        };
    } catch (error) {
        console.error(`Error fetching metadata for ${slug}:`, error);
        return {
            title: "Apoorva Products | Blog",
            description: "Read our latest blogs.",
            openGraph: {
                images: ["/assets/images/default/blog.jpg"],
                title: "Apoorva Products - Blog",
            },
        };
    }
}

// ✅ Generate Metadata dynamically (Next.js App Router)
export async function generateMetadata({ params }, parent) {
    const { slug } = await params;
    const metadata = await fetchBlogMetadata(slug);
    const previousImages = (await parent).openGraph?.images || [];

    return {
        ...metadata,
        openGraph: {
        ...metadata.openGraph,
        images: [...previousImages, ...(metadata.openGraph?.images || [])],
        },
    };
}

// ✅ Page Component
export default async function Page({ params }) {
    const { slug } = await params;

    let blogs = [];
    let singleBlog = {};

    try {
        const listRes = await fetch(`${API_URL}/blog`, {
            next: { revalidate: 10 },
            headers: { Accept: "application/json" },
        });

        const singleRes = await fetch(`${API_URL}/blog/${slug}`, {
            next: { revalidate: 10 },
            headers: { Accept: "application/json" },
        });

        const listData = await listRes.json();
        const singleData = await singleRes.json();

        blogs = listData?.blogs?.data || [];
        singleBlog = singleData?.blog || {};
    } catch (error) {
        console.error(`Error fetching blog data for ${slug}:`, error);
    }

    return (
        <React.Fragment>
        <InnerBanner title={singleBlog?.title || "Blog"} />
        <Suspense fallback={<Preloader />}>
            <BlogDetail blogs={blogs} singleBlog={singleBlog} />
        </Suspense>
        </React.Fragment>
    );
}
