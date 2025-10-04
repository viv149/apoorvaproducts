"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import Image from 'next/image';
import {useDispatch, useSelector} from "react-redux";
import Skeleton from 'react-loading-skeleton';
import { Col, Container, Row } from 'react-bootstrap';
import { BASE_URL, WEB_URL } from '@/utils/Global';
import HotDeal from '../home/HotDeal';
import DeliveryReturn from '@/ui/models/DeliveryReturn';
import ShareSocial from '@/ui/models/ShareSocial';
import { useAddToCart } from '@/hooks/useAddToCart';
import { resetProductDetails } from '@/redux/slices/productDetailsSlice';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';



export default function ProductDetail({ data, gallery }) {
    const dispatch = useDispatch();
    
    // Safety check for data
    if (!data) {
        return (
            <div className="container py-5">
                <div className="text-center">
                    <h1>Loading Product...</h1>
                    <p>Please wait while we load the product details.</p>
                </div>
            </div>
        );
    }
    
    const { 
        product, 
        specifications,
        relatedProducts,
    } = data;
    // Safety check for product
    if (!product) {
        return (
            <div className="container py-5">
                <div className="text-center">
                    <h1>Product Not Found</h1>
                    <p>The product you're looking for doesn't exist.</p>
                </div>
            </div>
        );
    }
    
    const productUrl = `${WEB_URL}/products/${product?.slug}`;
    const { websiteSetup } = useSelector((state) => state.websiteSetup || {});
    const { flashSale } = useSelector(state => state.flashSale || {});
    const [loading, setLoading] = useState(false);
    const [activeImage, setActiveImage] = useState(product?.thumb_image ? `${BASE_URL}/${product.thumb_image}` : '/assets/images/default/product.jpg');
    const {isProductInCartlist,handleCartListToggle} = useAddToCart();
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            if (typeof window !== 'undefined') {
                setIsMobile(window.innerWidth <= 768);
            }
        };
    
        checkMobile();
        if (typeof window !== 'undefined') {
            window.addEventListener('resize', checkMobile);
            return () => window.removeEventListener('resize', checkMobile);
        }
    }, []);
    
    const handleThumbnailClick = (imageUrl) => {
        setActiveImage(imageUrl);
    };

    console.log("product details page", product);
    useEffect(() => {
        if(!product){
            setLoading(true);
        }else{
            setLoading(false);
        }
        return () => dispatch(resetProductDetails());
    }, [dispatch]);
    
    return (
        <React.Fragment>
            
            {loading ? <Skeleton/>: <React.Fragment></React.Fragment>}

            <section className="flat-spacing-4 pt_0">
                <div className="tf-main-product section-image-zoom">
                    <div className="container">
                        <div className="row">
                            <div className={`col-md-6 d-flex ${isMobile ? 'flex-column-reverse' : 'flex-row-reverse'}`}>
                                {/* Main Image */}
                                <div className="flex-grow-1 d-flex align-items-center justify-content-center order-1 order-md-0 mb-3 mb-md-0">
                                    <div className="tf-product-media-wrap sticky-top">
                                        <Image
                                            className="lazyload img-fluid"
                                            src={activeImage}
                                            alt={product?.name || "Selected Product"}
                                            width={600}
                                            height={500}
                                            style={{ maxHeight: '500px', objectFit: 'contain' }}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                                        />
                                    </div>
                                </div>

                                {/* Thumbnails */}
                                <div
                                    className={`${isMobile ? 'w-100' : 'me-3'}`}
                                    style={isMobile ? { marginTop: '20px' } : { width: '100px' }}
                                >
                                    <Swiper
                                        direction={isMobile ? 'horizontal' : 'vertical'}
                                        spaceBetween={10}
                                        slidesPerView={4}
                                        style={
                                            isMobile
                                              ? { width: '100%', height: 'auto' }  // Horizontal: width full
                                              : { height: '400px' }                // Vertical: fixed height
                                        }
                                    >
                                    {/* Main thumb image */}
                                    <SwiperSlide className="item" onClick={() => handleThumbnailClick(`${BASE_URL}/${product?.thumb_image}`)}>
                                        <Image
                                            className="lazyload mb-2 img-fluid border"
                                            src={`${BASE_URL}/${product?.thumb_image}`}
                                            alt={product?.name || "Product thumbnail"}
                                            width={100}
                                            height={100}
                                            style={{ cursor: 'pointer', width: '100%' }}
                                            sizes="(max-width: 768px) 25vw, 10vw"
                                        />
                                    </SwiperSlide>

                                    {/* Gallery images */}
                                    {gallery && gallery.map((image) => (
                                        <SwiperSlide
                                            key={`product-gallery-${image.id}`}
                                            className="item"
                                            onClick={() => handleThumbnailClick(`${BASE_URL}/${image?.image}`)}
                                        >
                                        <Image
                                            className="lazyload mb-2 img-fluid border"
                                            src={`${BASE_URL}/${image?.image}`}
                                            alt={product?.name || "Product gallery image"}
                                            width={100}
                                            height={100}
                                            style={{ cursor: 'pointer', width: '100%' }}
                                            sizes="(max-width: 768px) 25vw, 10vw"
                                        />
                                        </SwiperSlide>
                                    ))}
                                    </Swiper>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="tf-product-info-wrap position-relative">
                                <div className="tf-zoom-main"></div>
                                    <div className="tf-product-info-list other-image-zoom">
                                        <div className="tf-product-info-title">
                                            <h5>{product?.name}</h5>
                                        </div>
                                        <div className="tf-product-info-badges">
                                            <div className="badges">{ product?.is_best === 1 ? "Best Seller" : ""}</div>
                                        </div>
                                        {
                                            product?.is_flash_sale ?
                                            <div className="tf-product-info-price">
                                                <div className="price-on-sale">{websiteSetup?.setting?.currency_icon}{product?.flash_price?.toFixed(2)}</div>
                                                <div className="compare-at-price">{websiteSetup.setting.currency_icon}{product?.offer_price?.toFixed(2)}</div>
                                                <div className="badges-on-sale">
                                                    <span>Flash Sale {flashSale?.offer}</span>% OFF
                                                </div>
                                            </div> : 
                                            <div className="tf-product-info-price">
                                                <div className="price-on-sale">{websiteSetup.setting.currency_icon}{product?.offer_price?.toFixed(2)}</div>
                                                <div className="compare-at-price">{websiteSetup.setting.currency_icon}{product?.price?.toFixed(2)}</div>
                                                <div className="badges-on-sale">
                                                    <span>
                                                        {product?.price && product?.offer_price
                                                        ? Math.round(((product.price - product.offer_price) / product.price) * 100)
                                                        : 0}
                                                    </span>% OFF
                                                </div>
                                            </div>
                                        }
                                        <div className="tf-product-info-liveview">
                                            <p className="fw-6 text-danger">{product?.qty < 1 ? "Out of stock" : ""}</p>
                                        </div>
                                        <div className="tf-product-info-buy-button">
                                            <form className="d-flex w-50 mb-2">
                                                {loading ? <Skeleton width={200}
                                                                     height={40}/> : isProductInCartlist(product.id) ?
                                                    <Link href="#" onClick={(e) => {
                                                        e.preventDefault();
                                                        handleCartListToggle(product.id)
                                                    }}
                                                             className="tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn btn-add-to-cart">
                                                        <span> Remove From Cart </span>
                                                        
                                                    </Link> : <Link href="#" onClick={(e) => {
                                                        e.preventDefault();
                                                        handleCartListToggle(product.id)
                                                    }}
                                                        className="tf-btn btn-fill justify-content-center fw-6 fs-16 flex-grow-1 animate-hover-btn btn-add-to-cart">
                                                        <span> Add To Cart </span>
                                                        
                                                    </Link>
                                                }
                                            </form>
                                        </div>
                                        <div className="tf-product-info-extra-link">
                                            <Link href="#" data-bs-target="#delivery_return" data-bs-toggle="modal"
                                                     className="tf-product-extra-icon">
                                                <div className="icon">
                                                    <svg className="d-inline-block" xmlns="http://www.w3.org/2000/svg"
                                                         width="22" height="18" viewBox="0 0 22 18" fill="currentColor">
                                                        <path d="M21.7872 10.4724C21.7872 9.73685 21.5432 9.00864 21.1002 8.4217L18.7221 5.27043C18.2421 4.63481 17.4804 4.25532 16.684 4.25532H14.9787V2.54885C14.9787 1.14111 13.8334 0 12.4255 0H9.95745V1.69779H12.4255C12.8948 1.69779 13.2766 2.07962 13.2766 2.54885V14.5957H8.15145C7.80021 13.6052 6.85421 12.8936 5.74468 12.8936C4.63515 12.8936 3.68915 13.6052 3.33792 14.5957H2.55319C2.08396 14.5957 1.70213 14.2139 1.70213 13.7447V2.54885C1.70213 2.07962 2.08396 1.69779 2.55319 1.69779H9.95745V0H2.55319C1.14528 0 0 1.14111 0 2.54885V13.7447C0 15.1526 1.14528 16.2979 2.55319 16.2979H3.33792C3.68915 17.2884 4.63515 18 5.74468 18C6.85421 18 7.80021 17.2884 8.15145 16.2979H13.423C13.7742 17.2884 14.7202 18 15.8297 18C16.9393 18 17.8853 17.2884 18.2365 16.2979H21.7872V10.4724ZM16.684 5.95745C16.9494 5.95745 17.2034 6.08396 17.3634 6.29574L19.5166 9.14894H14.9787V5.95745H16.684ZM5.74468 16.2979C5.27545 16.2979 4.89362 15.916 4.89362 15.4468C4.89362 14.9776 5.27545 14.5957 5.74468 14.5957C6.21392 14.5957 6.59575 14.9776 6.59575 15.4468C6.59575 15.916 6.21392 16.2979 5.74468 16.2979ZM15.8298 16.2979C15.3606 16.2979 14.9787 15.916 14.9787 15.4468C14.9787 14.9776 15.3606 14.5957 15.8298 14.5957C16.299 14.5957 16.6809 14.9776 16.6809 15.4468C16.6809 15.916 16.299 16.2979 15.8298 16.2979ZM18.2366 14.5957C17.8853 13.6052 16.9393 12.8936 15.8298 12.8936C15.5398 12.8935 15.252 12.943 14.9787 13.04V10.8511H20.0851V14.5957H18.2366Z"></path></svg>
                                                </div>
                                                <div className="text fw-6"> Return Policy</div>
                                            </Link>
                                            <Link href="#" data-bs-target="#share_social" data-bs-toggle="modal" className="tf-product-extra-icon">
                                                <div className="icon">
                                                    <i className="icon-share"></i>
                                                </div>
                                                <div className="text fw-6">Share</div>
                                            </Link>
                                        </div>
                                        <div className="tf-product-info-title">
                                            <strong>Short Description</strong>
                                            <p className='text-secondary'>{product?.short_description}</p>
                                        </div>
                                        <div className="tf-product-info-delivery-return">
                                            <div className="widget-content-inner">
                                                <div className="quantity-title fw-6 mb-2">Specifications</div>
                                                <table className="tf-pr-attrs">
                                                    <tbody>
                                                        {/* <tr className="tf-attr-pa-color">
                                                            <th className="tf-attr-label">Weight</th>
                                                            <td className="tf-attr-value">
                                                                <p>{product?.weight} gram</p>
                                                            </td>
                                                        </tr> */}
                                                        <tr className="tf-attr-pa-size">
                                                            <th className="tf-attr-label">SKU</th>
                                                            <td className="tf-attr-value">
                                                                <p>{product?.sku}</p>
                                                            </td>
                                                        </tr>
                                                        {/* Dynamic Rows for Tags */}
                                                        <tr className="tf-attr-pa-size">
                                                            <th className="tf-attr-label">Tags</th>
                                                            <td className="tf-attr-value">
                                                                {product?.tags 
                                                                    ? Array.isArray(product.tags) 
                                                                        ? product.tags.map(tag => <p key={tag.value}>{tag.value}</p>) 
                                                                        : JSON.parse(product?.tags).map((tag, index) => <span key={index}> {tag?.value},</span>)
                                                                    : <p>No tags available</p>
                                                                }
                                                            </td>
                                                        </tr>

                                                        {/* Dynamic Rows for Specifications */}
                                                        {
                                                            specifications && specifications?.length > 0 ? (
                                                                specifications?.map((spec, index) => (
                                                                    <tr key={`spec-${index}`}>
                                                                        <th>{spec?.key?.key}</th>
                                                                        <td>{spec?.specification}</td>
                                                                    </tr>
                                                                ))
                                                            )  : null
                                                            
                                                        }
                                                    </tbody>
                                                </table>
                                            </div>
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            <section className="flat-spacing-17 pt_0">
                <Container>
                    <Row>
                        <Col lg="12">
                            <div className="widget-tabs style-has-border">
                                <ul className="widget-menu-tab">
                                    <li className="item-title active">
                                        <span className="inner">Description</span>
                                    </li>
                                </ul>
                                <div className="widget-content-tab">
                                    <div className="widget-content-inner active">
                                        <div className="">
                                            <p className="mb_30" dangerouslySetInnerHTML={{ __html: product?.long_description }} ></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <ShareSocial 
                productUrl={productUrl} 
                title={product?.short_name} 
                image={product?.thumb_image}
                description={product?.short_description} 
            />
            <DeliveryReturn/>
            {
                relatedProducts && relatedProducts.length > 0 ? <HotDeal newArrivalProducts={relatedProducts} title="Related Products"/> : null
            }
            
        </React.Fragment>
    )
}

