"use client";

import React, { useEffect } from 'react'
import { Container } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAddToCart } from '@/hooks/useAddToCart';
import Preloader from '@/components/include/Preloader';
import { fetchWishlist, removeFromWishlist } from '@/redux/slices/wishlistSlice';
import { showConfirm, showError } from '@/utils/sweetalertManage';
import { BASE_URL } from '@/utils/Global';
import authGuard from '../../Middleware/isAuth';
import { currency } from '@/utils/Currency';

const WishlistPage = () => {

  const router = useRouter();

  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector(state => state.auth);
  const { wishlist, loading : wishloading } = useSelector((state) => state.wishlist);
  const { handleCartListToggle, isProductInCartlist } = useAddToCart(); // No longer needs productId as a parameter
  const { websiteSetup } = useSelector(state => state.websiteSetup);

  useEffect(() => {
    dispatch(fetchWishlist());
  },[]);

  const handleAddToCart = async (productId) => {
    if (isLoggedIn) {
        await handleCartListToggle(productId);
        // showConfirm(isProductInCartlist(productId) ? "Removed from cart" : "Added to cart");
    } else {
        router.push('/login'); // Redirect to login if not logged in
    }
  };

  // Handle removing from wishlist
  const handleRemoveFromWishlist = (wishlistId) => {
    if (wishlistId) { // If the product is in the wishlist
        dispatch(removeFromWishlist(wishlistId))
          .unwrap()
          .then(() => showConfirm("Removed successfully"))
          .catch((error) => showError(error.message || "Failed to remove from wishlist"));
    }
  };

  if(wishloading || !wishlist){
    return <Preloader/>
  }

  


  return (
    <React.Fragment>
        <section className="flat-spacing-2">
            <Container>
                <div className="grid-layout wrapper-shop" data-grid="grid-4">
                    {
                      wishlist?.length > 0 ? 
                      wishlist.map((data, index) => {
                        const inCart = isProductInCartlist(data.product_id);
                        return(
                          <div key={`wishlistproduct-${index}`} className="card-product">
                            <div className="card-product-wrapper">
                                <Link href={`/product-detail/${data.product.slug}`} className="product-img" style={{height: "314px"}}>
                                    <img className="lazyload img-product" data-src={`${BASE_URL}/${data.product.thumb_image}`} src={`${BASE_URL}/${data.product.thumb_image}`} alt="image-product"/>
                                    <img className="lazyload img-hover" data-src={`${BASE_URL}/${data.product.thumb_image}`} src={`${BASE_URL}/${data.product.thumb_image}`} alt="image-product"/>
                                </Link>
                                <div className="list-product-btn type-wishlist">
                                    <button onClick={() => handleRemoveFromWishlist(data.id)} className="box-icon bg_white wishlist">
                                        <span className="tooltip">Remove Wishlist</span>
                                        <span className="icon icon-delete"></span>
                                    </button>
                                </div>
                                <div className="list-product-btn ">
                                  <button onClick={() => handleAddToCart(data.product_id)} className="box-icon bg_white quick-add tf-btn-loading">
                                  <span className={inCart ? "icon icon-bag text-danger" : "icon icon-bag"}></span>
                                  <span className="tooltip">{inCart ? "Remove from cart" : "Add to cart"}</span>
                                  </button>
                                </div>
                            </div>
                            <div className="card-product-info">
                                <Link href={`/product-detail/${data.product.slug}`} className="title link">{data.product.name}</Link>
                                <span className="price">{currency.icon}{data.product.price}</span>
                            </div>
                          </div>
                        )
                      }
                        
                      ) : 
                        <div className="text-center mt-3">
                          <img src={`${BASE_URL}/${websiteSetup?.image_content?.empty_wishlist}`} alt="Empty Cart"/>
                          <p>No products added in wishslist</p>
                        </div>
                    }
                </div>
            </Container>
        </section>
    </React.Fragment>
  )
}


export default authGuard(WishlistPage);