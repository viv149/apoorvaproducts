"use client"
import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import Link from 'next/link'; // Use Next.js Link component instead of NavLink
import 'swiper/css';
import 'swiper/swiper-bundle.css';
import 'swiper/css/navigation';
import { useDispatch, useSelector } from "react-redux";
import { BASE_URL } from '@/utils/Global';
import { currency } from '@/utils/Currency';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useWishlist } from '@/hooks/useWishlist';
import { fetchWishlist } from '@/redux/slices/wishlistSlice';
import { fetchHomeData } from '@/redux/slices/homeSlice';

export default function HotDeal({title, newArrivalProducts: propProducts}) {
    const swiperRef = useRef(null);
    const dispatch = useDispatch();
    const { isLoggedIn } = useSelector((state) => state.auth);
    const { flashSale } = useSelector(state => state.flashSale);
    const { newArrivalProducts: stateProducts } = useSelector(state => state.home);
    
    // Use prop products if provided, otherwise use state products
    const newArrivalProducts = propProducts || stateProducts;

    const { handleCartListToggle, isProductInCartlist } = useAddToCart();
    const { handleWishlistToggle, isProductInWishlist } = useWishlist();

    useEffect(() => {
        // Only fetch home data if we don't have prop products
        if (!propProducts && (!newArrivalProducts || newArrivalProducts.length === 0)) {
            dispatch(fetchHomeData());
        }
    }, [propProducts, newArrivalProducts, dispatch]);
    

    useEffect(() => {
        if (isLoggedIn) {
            dispatch(fetchWishlist());
        }
    }, [isLoggedIn, dispatch]);

    const handleNext = () => {
        if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.slideNext();
        }
    };

    const handlePrev = () => {
        if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.slidePrev();
        }
    };

    if (!newArrivalProducts || newArrivalProducts.length === 0) {
        return <div></div>;
    }


    
    return (
        <section className="flat-spacing-2">
            <div className="container">
                <div className="flat-title flex-row justify-content-between gap-10 flex-wrap px-0">
                    <span className="title wow fadeInUp" data-wow-delay="0s">{title}</span>
                </div>
                <div className="wrap-carousel wrap-sw-3">
                    <Swiper
                        ref={swiperRef}
                        spaceBetween={10}
                        slidesPerView={4}
                        breakpoints={{
                            0: { slidesPerView: 1 },
                            500: { slidesPerView: 3 },
                            1000: { slidesPerView: 4 }
                        }}
                        autoplay={{ delay: 3000, disableOnInteraction: false }}
                        navigation={false}
                        modules={[Navigation, Autoplay]}
                    >
                        {
                            newArrivalProducts.map((data, index) => (
                                <SwiperSlide key={`product-${index}`} className='h-100 align-self-stretch'>
                                    <div className="card-product style-8 border-1 h-100">
                                        <div className="card-product-wrapper">
                                            <Link href={`/products/${data.slug}`} className="product-img" passHref>
                                                <img className="lazyload img-product" data-src={`${BASE_URL}/${data.thumb_image}`} src={`${BASE_URL}/${data.thumb_image}`} alt="image-product" />
                                                <img className="lazyload img-hover" data-src={`${BASE_URL}/${data.thumb_image}`} src={`${BASE_URL}/${data.thumb_image}`} alt="image-product" />
                                            </Link>
                                            <div className="list-product-btn absolute-2">
                                                <button
                                                    className="box-icon bg_white wishlist btn-icon-action"
                                                    onClick={() => handleCartListToggle(data.id)}
                                                >
                                                    <span className={isProductInCartlist(data.id) ? "icon icon-bag text-danger" : "icon icon-bag"}></span>
                                                    <span className="tooltip">{isProductInCartlist(data.id) ? "Remove from Cart" : "Add to Cart"}</span>
                                                </button>
                                                <button
                                                    className="box-icon bg_white wishlist btn-icon-action"
                                                    onClick={() => handleWishlistToggle(data.id)}
                                                >
                                                    <span className={isProductInWishlist(data.id) ? "icon icon-heart-full text-danger" : "icon icon-heart"}></span>
                                                    <span className="tooltip">{isProductInWishlist(data.id) ? "Remove from Wishlist" : "Add to Wishlist"}</span>
                                                </button>
                                            </div>
                                            {
                                                data?.is_flash_sale && flashSale?.offer ? 
                                                <div className="on-sale-wrap text-end">
                                                    <div className="on-sale-item pre-order bg-danger">Flash Sale {flashSale?.offer}%</div>
                                                </div> : null
                                            }
                                        </div>
                                        <div className="card-product-info text-center">
                                            <Link href={`/products/${data.slug}`} className="title link" passHref>
                                                {data.name}
                                            </Link>
                                            <span className="price">
                                                {
                                                    data?.is_flash_sale ? `${currency.icon} ${data?.flash_price.toFixed(2)}` : `${currency.icon} ${data.offer_price}`
                                                }
                                            </span>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))
                        }
                    </Swiper>
                    <div className="nav-sw disable-line nav-next-slider nav-next-product box-icon w_46 round" onClick={handlePrev}>
                        <span className="icon icon-arrow-left"></span>
                    </div>
                    <div className="nav-sw disable-line nav-prev-slider nav-prev-product box-icon w_46 round" onClick={handleNext}>
                        <span className="icon icon-arrow-right"></span>
                    </div>
                </div>
            </div>
        </section>
    );
}
