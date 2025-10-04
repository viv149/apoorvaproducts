"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { fetchHomeData } from '@/redux/slices/homeSlice';
import { useWishlist } from '@/hooks/useWishlist';
import { useAddToCart } from '@/hooks/useAddToCart';
import { 
    fetchCategoriesData, 
    fetchProductBySubCategory, 
} from '@/redux/slices/productSlice';

import { BASE_URL } from '@/utils/Global';
import { currency } from '@/utils/Currency';
import HotDeal from '../home/HotDeal';


export default function ProductsByCategory({ data = {}, categories, products }) {

    const router = useRouter();
    const dispatch = useDispatch();
    const params = useParams();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get('page')) || 1; 
    const categoryId = searchParams.get('categoryid');
    const subCategoryId = searchParams.get('subCategoryId');
    const [ loading, setLoading ] = useState(false);
    const { websiteSetup } = useSelector((state) => state.websiteSetup);
    const { topRatedVisibility, topRatedProducts } = useSelector(state => state.home)
    const { isLoggedIn } = useSelector(state => state.auth);
    const { flashSale } = useSelector(state => state.flashSale);
    const { handleCartListToggle, isProductInCartlist } = useAddToCart(); // No longer needs productId as a parameter
    const { handleWishlistToggle, isProductInWishlist } = useWishlist(isLoggedIn);

    const socialLinks = websiteSetup.social_links;

    const handlePageChange = (page) => {
        if (page) {
            router.push(`/products?page=${page}`); // Update URL dynamically
        }
    };


    const normalizedProducts = Array.isArray(products) ? products : products?.data || [];


    useEffect(() => {
        dispatch(fetchHomeData())
        if (subCategoryId) {
            dispatch(fetchProductBySubCategory(subCategoryId));
        } else {
            dispatch(fetchCategoriesData());
        }
    }, [dispatch, categoryId, subCategoryId, currentPage]);

  


    const handleAddToCart = async (productId) => {
        if (isLoggedIn) {
            await handleCartListToggle(productId);
            // showConfirm(isProductInCartlist(productId) ? "Removed from cart" : "Added to cart");
        } else {
            router.push('/login'); // Redirect to login if not logged in
        }
    };


    return (
        <React.Fragment>
            <section className="flat-spacing-1">
                <div className="container">
                    {/* Shop Controls */}
                    <div className="tf-shop-control grid-3 align-items-center">
                        <div className="tf-control-filter">
                            {/* <Link href="#filterShop" data-bs-toggle="offcanvas" aria-controls="offcanvasLeft" className="tf-btn-filter"><span className="icon icon-filter"></span><span className="text">Filter</span></Link>  */}
                        </div>
                    </div>
                    <div className="tf-row-flex">
                        <aside className="tf-shop-sidebar wrap-sidebar-mobile">
                            <div className="widget-facet wd-categories">
                                <div className="facet-title" data-bs-target="#categories" data-bs-toggle="collapse" aria-expanded="true" aria-controls="categories">
                                    <span>Product categories</span>
                                    <span className="icon icon-arrow-up"></span>
                                </div>
                                <div id="categories" className="collapse show">
                                    <ul className="list-categoris current-scrollbar mb_36">
                                        {categories.map(category => {
                                            // Calculate the total product count by summing up the counts of active subcategories
                                            const totalProductCount = category.product_count;
                                            return (
                                                <li key={category.slug} className={`cate-item ${ parseInt(params.id) === category.id ? "current" : ""}`}>
                                                    <Link href={`/products/category/${category.id}`}>
                                                        <span>{category.name}</span>&nbsp;<span>({totalProductCount})</span>
                                                    </Link>
                                                </li>
                                            );
                                        })}
                                        <li className="cate-item">
                                            <Link href="/products" className='text-danger'><span>View all</span></Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="widget-facet">
                                <div className="facet-title" data-bs-target="#gallery" data-bs-toggle="collapse" aria-expanded="true" aria-controls="gallery">
                                    <span>Gallery</span>
                                    <span className="icon icon-arrow-up"></span>
                                </div>
                                <div id="gallery" className="collapse show">
                                    <div className="grid-3 gap-4 mb_36">
                                        {
                                            normalizedProducts?.map(data => (
                                                <Link key={data?.slug} href={`/products/${data?.slug}`} className="item-gallery">
                                                    <Image 
                                                        className="lazyload " 
                                                        data-src={`${BASE_URL}/${data.thumb_image}`} 
                                                        src={`${BASE_URL}/${data.thumb_image}`} 
                                                        alt="img-gallery"
                                                        width={100}
                                                        height={100}
                                                        blurDataURL='/assets/images/products/blur.png'
                                                    />
                                                </Link>
                                            ))}
                                    </div>
                                </div>
                            </div>

                            <div className="widget-facet">
                                <div className="facet-title" data-bs-target="#follow" data-bs-toggle="collapse" aria-expanded="true" aria-controls="follow">
                                    <span>Follow us</span>
                                    <span className="icon icon-arrow-up"></span>
                                </div>
                                <div id="follow" className="collapse show">
                                    <ul className="tf-social-icon d-flex gap-10">
                                        {
                                            socialLinks.map((data, index) => (
                                                <li key={`social_link-${index}`}><Link href={data.link} className="box-icon w_34 round social-facebook social-line" target='_blank'><i className={data.icon}></i></Link></li>
                                            ))
                                        }
                                    </ul>
                                </div>
                            </div>
                        </aside>

                        <div className="tf-shop-content">
                            <div className="grid-layout wrapper-shop" data-grid="grid-3">
                                {loading ? <div>Loading...</div> : normalizedProducts?.map(data => {
                                    const inCart = isProductInCartlist(data.id);
                                    const inWishlist = isProductInWishlist(data.id); // Check if product is in wishlist
                                    return (
                                        <div key={data.id} className="card-product">
                                            <div className="card-product-wrapper">
                                                <Link href={`/products/${data?.slug}`} className="product-img">
                                                    <Image 
                                                        className="lazyload img-product" 
                                                        data-src={`${BASE_URL}/${data.thumb_image}`} 
                                                        src={`${BASE_URL}/${data.thumb_image}`} 
                                                        alt={data.name || "Product image"}
                                                        width={400}
                                                        height={400}
                                                        blurDataURL='/assets/images/products/blur.png'
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    />
                                                    <Image 
                                                        className="lazyload img-hover" 
                                                        data-src={`${BASE_URL}/${data.thumb_image}`} 
                                                        src={`${BASE_URL}/${data.thumb_image}`} 
                                                        alt={data.name || "Product hover image"} 
                                                        width={400}
                                                        height={400}
                                                        blurDataURL='/assets/images/products/blur.png' 
                                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                    />
                                                </Link>

                                                <div className="list-product-btn absolute-2">
                                                    {/* button for add or remove from cart */}
                                                    <button onClick={() => handleAddToCart(data.id)} className="box-icon bg_white quick-add tf-btn-loading">
                                                        <span className={inCart ? "icon icon-bag text-danger" : "icon icon-bag"}></span>
                                                        <span className="tooltip">{inCart ? "Remove from cart" : "Add to cart"}</span>
                                                    </button>

                                                    {/* button for add or remove from wishlist  */}
                                                    <button onClick={() => handleWishlistToggle(data.id)} className={`box-icon ${inWishlist ? "bd-danger" : ""} bg_white wishlist tf-btn-loading`}>
                                                        <span className={inWishlist ? "icon icon-heart-full text-danger" : "icon icon-heart"}></span>
                                                        <span className="tooltip">{inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}</span>
                                                    </button>
                                                </div>
                                                {
                                                    data?.is_flash_sale ?
                                                        <div class="on-sale-wrap text-end">
                                                            <div class="on-sale-item pre-order bg-danger">Flash Sale {flashSale?.offer}%</div>
                                                        </div> : null
                                                }
                                            </div>
                                            <div className="card-product-info">
                                                <Link href={`/products/${data?.slug}`} className="title link">{data.name}</Link>
                                                <span className="price">Mrp: {currency.icon}{data.price}</span>
                                                <span className="price">
                                                    {
                                                        data?.is_flash_sale ? `${currency.icon} ${data?.flash_price.toFixed(2)}` : `${currency.icon} ${data.offer_price}`
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            {/* pagination */}
                            {/* <ul className="tf-pagination-wrap tf-pagination-list">
                                <li className="active">
                                    <Link to="#" className="pagination-link">1</Link>
                                </li>
                                <li>
                                    <Link to="#" className="pagination-link animate-hover-btn">2</Link>
                                </li>
                                <li>
                                    <Link to="#" className="pagination-link animate-hover-btn">3</Link>
                                </li>
                                <li>
                                    <Link to="#" className="pagination-link animate-hover-btn">4</Link>
                                </li>
                                <li>
                                    <Link to="#" className="pagination-link animate-hover-btn">
                                        <span className="icon icon-arrow-right"></span>
                                    </Link>
                                </li>
                            </ul> */}
                             <ul className="tf-pagination-wrap tf-pagination-list">
                                {products?.links?.map((link, index) => (
                                    <li
                                        key={index}
                                        className={link.active ? "active" : ""}
                                        onClick={() =>
                                            link.url && handlePageChange(new URL(link.url).searchParams.get("page"))
                                        }
                                    >
                                        <Link href="#" className="pagination-link">
                                            {link.label.replace("&laquo; Previous", "«").replace("Next &raquo;", "»")}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                </div>
            </section>
            {
                topRatedVisibility ? <HotDeal newArrivalProducts={topRatedProducts} title="Top Products" /> : null
            }

        </React.Fragment>
    );
}
