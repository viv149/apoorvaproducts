"use client";

import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { BASE_URL } from '@/utils/Global';
import DateFormat from '@/utils/DateFormat';
import Image from 'next/image';
import { useParams } from 'next/navigation';


export default function BlogDetail({ blogs, singleBlog }) {

    const slug = useParams();
    // Get the index of the current blog in BlogList array
    const currentIndex = blogs?.findIndex((blogItem) => blogItem?.slug === slug.slug);

    // Get previous and next blogs based on the index
    const prevBlog = currentIndex > 0 ? blogs[currentIndex - 1] : null;
    const nextBlog = currentIndex < blogs?.length - 1 ? blogs[currentIndex + 1] : null;

 
    // Handle case when singleBlog or singleBlog.blog is undefined
    if (!singleBlog) {
        return <div>Blog not found</div>;
    }

    console.log("Single Blog ", singleBlog);
    return (
        <React.Fragment>
            <section className="blog-detail">
                <Container>
                    <Row>
                        <Col lg="12">
                            <div className="blog-detail-main">
                                <div className="blog-detail-main-heading">
                                    <ul className="tags-lists justify-content-center">
                                        <li>
                                            <Link href="#" className="tags-item">{singleBlog.blog_category_id || "Category"}</Link>
                                        </li>
                                    </ul>
                                    <div className="meta">by <span>admin</span> on <span>{DateFormat(singleBlog.updated_at)}</span></div>
                                    <div className="image">
                                        <Image 
                                            className="lazyload" 
                                            data-src={`${BASE_URL}/${singleBlog.image}`} 
                                            src={`${BASE_URL}/${singleBlog.image}`} 
                                            alt={singleBlog.title || "Blog image"}
                                            width={800}
                                            height={600}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                                        />
                                    </div>
                                </div>
                                <blockquote>
                                    <div className="icon">
                                        <Image src="/assets/images/item/quote.svg" alt="Quote icon" width={24} height={24} />
                                    </div>
                                    <div className="text" dangerouslySetInnerHTML={{ __html: singleBlog.description }} ></div>
                                </blockquote>
                                
                                <div className="bot d-flex justify-content-between flex-wrap align-items-center">
                                    <ul className="tags-lists">
                                        <li>
                                            <Link href={`/products/category/${singleBlog.blog_category_id}`} className="tags-item"><span>{singleBlog.category.name}</span></Link>
                                        </li>
                                    </ul>
                                </div>

                                {/* Dynamic Previous and Next navigation */}
                                <div className="tf-article-navigation">
                                    <div className="item position-relative d-flex w-100 prev">
                                        {prevBlog ? (
                                            <Link href={`/blog/${prevBlog.slug}`} className="icon">
                                                <i className="icon-arrow-left"></i>
                                            </Link>
                                        ) : (
                                            <span className="icon icon-disabled">
                                                <i className="icon-arrow-left"></i>
                                            </span>
                                        )}
                                        {prevBlog && (
                                            <div className="inner">
                                                <Link href={`/blog/${prevBlog.slug}`}>PREVIOUS</Link>
                                                <h6>
                                                    <Link href={`/blog/${prevBlog.slug}`}>{prevBlog.title}</Link>
                                                </h6>
                                            </div>
                                        )}
                                    </div>
                                    <div className="item position-relative d-flex w-100 justify-content-end next">
                                        {nextBlog ? (
                                            <div className="inner text-end">
                                                <Link href={`/blog/${nextBlog.slug}`}>NEXT</Link>
                                                <h6>
                                                    <Link href={`/blog/${nextBlog.slug}`}>{nextBlog.title}</Link>
                                                </h6>
                                            </div>
                                        ) : (
                                            <span className="inner text-end disabled">
                                                <span>NEXT</span>
                                            </span>
                                        )}
                                        {nextBlog ? (
                                            <Link href={`/blog/${nextBlog.slug}`} className="icon">
                                                <i className="icon-arrow-right"></i>
                                            </Link>
                                        ) : (
                                            <span className="icon icon-disabled">
                                                <i className="icon-arrow-right"></i>
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Related article */}
            <section className="mb_30">
                <Container>
                    <div className="flat-title">
                        <h5 className="">Related Articles</h5>
                    </div>
                    <div className="hover-sw-nav view-default hover-sw-5">
                        <Swiper
                            modules={[Navigation]}
                            spaceBetween={30}
                            slidesPerView={3}
                            navigation={{
                                nextEl: '.nav-next-slider',
                                prevEl: '.nav-prev-slider',
                            }}
                            pagination={{ clickable: false }}
                            breakpoints={{
                                768: { slidesPerView: 3 },
                                576: { slidesPerView: 2 }
                            }}
                        >
                        {blogs.map((data, index) => (
                            <SwiperSlide key={`blog-list${index}`}>
                                <div className="blog-article-item">
                                    <div className="article-thumb radius-10">
                                        <Link href={`/blog/${data.slug}`}>
                                            <Image 
                                                className="lazyload" 
                                                data-src={`${BASE_URL}/${data.image}`} 
                                                src={`${BASE_URL}/${data.image}`} 
                                                alt={data.title || "Related blog image"}
                                                width={300}
                                                height={200}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        </Link>
                                        <div className="article-label">
                                            <Link href={`/products/category/${data.category.id}`} className="tf-btn style-2 btn-fill radius-3 animate-hover-btn">{data?.category.name}</Link>
                                        </div>
                                    </div>
                                    <div className="article-content">
                                        <div className="article-title">
                                            <Link href={`/blog/${data.slug}`} className="">{data.title}</Link>
                                        </div>
                                        <div className="article-btn">
                                            <Link href={`/blog/${data.slug}`} className="tf-btn btn-line fw-6">Read more<i className="icon icon-arrow1-top-left"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                        <div className="nav-sw nav-next-slider nav-next-recent box-icon w_46 round"><span className="icon icon-arrow-left"></span></div>
                        <div className="nav-sw nav-prev-slider nav-prev-recent box-icon w_46 round"><span className="icon icon-arrow-right"></span></div>
                        </Swiper>
                    </div>
                </Container>
            </section>
        </React.Fragment>
    )
}
