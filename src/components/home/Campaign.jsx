"use client"

import React, { useEffect, useState } from 'react';
import { BASE_URL } from '@/utils/Global';
import Image from 'next/image';
import Link from 'next/link';

export default function Campaign({ banners }) {
    // Default image URL
    const DEFAULT_IMAGE = "/assets/images/default/comming-soon.jpg";

    // State to hold screen size
    const [slideStyles, setSlideStyles] = useState({ width: '100%', marginRight: '15px' });

    useEffect(() => {
        // Function to determine width based on screen size
        const getSlideStyles = () => {
            const screenWidth = window.innerWidth;
            let slideWidth = '100%'; // default for mobile
            let marginRight = '15px';

            if (screenWidth > 1200) {
                slideWidth = '643.5px'; // large screens
                marginRight = '30px';
            } else if (screenWidth > 768) {
                slideWidth = '50%'; // tablets
                marginRight = '20px';
            }

            setSlideStyles({ width: slideWidth, marginRight });
        };

        // Call function initially
        getSlideStyles();

        // Listen for window resize
        window.addEventListener('resize', getSlideStyles);

        // Cleanup event listener on unmount
        return () => window.removeEventListener('resize', getSlideStyles);
    }, []);

    // Check if banners are available, replace null banners with default image
    const hasBannerOne = banners?.bannerOne;
    const hasBannerTwo = banners?.bannerTwo;

    const bannerOneImage = hasBannerOne?.image ? `${BASE_URL}/${hasBannerOne.image}` : DEFAULT_IMAGE;
    const bannerTwoImage = hasBannerTwo?.image ? `${BASE_URL}/${hasBannerTwo.image}` : DEFAULT_IMAGE;

    if (!hasBannerOne && !hasBannerTwo) {
        return null; // Don't render anything if both banners are null
    }

    return (
        <section className="flat-spacing-28">
            <div className="container">
                <div className="swiper tf-sw-collection">
                    <div className="swiper-wrapper">
                        {hasBannerOne && (
                            <div key="campaign-1" className="swiper-slide" style={slideStyles}>
                                <div className="collection-item-v4 st-lg hover-img">
                                    <div className="collection-inner">
                                        <Link href={`/products/category/${hasBannerOne?.categories_id}`}
                                            className="collection-image img-style radius-10 o-hidden">
                                            <img className="lazyload" src={bannerOneImage} alt="collection-img" />
                                        </Link>
                                        <div className="collection-content text-start">
                                            <h5 className="heading">{hasBannerOne?.title_one || ''}</h5>
                                            <p className="subtext">{hasBannerOne?.title_two || ''}</p>
                                            <Link href={`/products/category/${hasBannerOne?.categories_id}`} className="tf-btn btn-line">
                                                <span>Shop Collection</span>
                                                <i className="icon icon-arrow1-top-left"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        { hasBannerTwo ? (
                            <div key="campaign-2" className="swiper-slide" style={slideStyles}>
                                <div className="collection-item-v4 st-lg hover-img">
                                    <div className="collection-inner">
                                        <Link href={`/product/${hasBannerTwo?.product_slug}/${hasBannerTwo?.categories_id}`}
                                            className="collection-image img-style radius-10 o-hidden">
                                            <Image 
                                                className="lazyload" 
                                                src={bannerTwoImage} 
                                                alt="Campaign banner image" 
                                                width={643}
                                                height={643}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                            />
                                        </Link>
                                        <div className="collection-content text-start">
                                            <h5 className="heading">{hasBannerTwo?.title_one || ''}</h5>
                                            <p className="subtext">{hasBannerTwo?.title_two || ''}</p>
                                            <Link href={`/product/${hasBannerTwo?.categories_id}`} className="tf-btn btn-line">
                                                <span>Shop Collection</span>
                                                <i className="icon icon-arrow1-top-left"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div key="campaign-2" className="swiper-slide" style={slideStyles}>
                                <div className="collection-item-v4 st-lg hover-img">
                                    <div className="collection-inner">
                                        <Link href="#"
                                            className="collection-image img-style radius-10 o-hidden">
                                            <Image 
                                                className="lazyload" 
                                                src={DEFAULT_IMAGE} 
                                                alt="Default campaign image" 
                                                width={643}
                                                height={643}
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                            />
                                        </Link>
                                        <div className="collection-content text-start">
                                            <h5 className="heading"></h5>
                                            <p className="subtext"></p>
                                            <Link href="#" className="tf-btn btn-line">
                                                <span>Shop Collection</span>
                                                <i className="icon icon-arrow1-top-left"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )
                        }
                    </div>
                </div>
            </div>
        </section>
    );
}
