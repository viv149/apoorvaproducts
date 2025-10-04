import React, {useEffect, useMemo, useState} from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { fetchAddToCart } from '../../redux/slices/addToCartSlice';
import { currency } from '@/utils/Currency';
import { BASE_URL } from '@/utils/Global';
import { useAddToCart } from '@/hooks/useAddToCart';
import Image from 'next/image';


const ShoppingCart = () => {

    const dispatch = useDispatch();
    const {addToCart, loading} = useSelector(state => state.addToCart);
    const {isLoggedIn} = useSelector(state => state.auth);
    const { websiteSetup } = useSelector(state => state.websiteSetup);
    const {
        handleRemoveCart,
        incrementQty,
        decrementQty
    } = useAddToCart(isLoggedIn);
    const {
        flashSale, 
      } = useSelector(state => state.flashSale);
    
    const router = useRouter();

    useEffect(() => {
        if (isLoggedIn) {
            dispatch(fetchAddToCart());
        }
    }, [isLoggedIn]);

    // Calculate and set the subtotal whenever addToCart or quantities change
    
    const getProductPrice = (product) => {
        return flashSale?.offer && product?.is_flash_sale
        ? product.flash_price
        : product.offer_price;
    };

    const subTotal = useMemo(() => {
        return addToCart?.reduce((total, item) => total + getProductPrice(item.product) * item.qty, 0);
    }, [addToCart, flashSale]);


   


    const handleCheckout = (e) => {
        e.preventDefault();
        e.stopPropagation();
        router.push("/checkout");
    };


    return (
        <div className="modal fullRight fade modal-shopping-cart " id="shoppingCartModal">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="header">
                        <div className="title fw-5">Shopping cart</div>
                        <span className="icon-close icon-close-popup" data-bs-dismiss="modal"></span>
                    </div>
                    <div className="wrap">
                        <div className="tf-mini-cart-wrap">
                            <div className="tf-mini-cart-main">
                                <div className="tf-mini-cart-sroll">
                                    <div className="tf-mini-cart-items">
                                        {
                                            loading ? <Skeleton count={2} height={100}/> :
                                                (addToCart?.length === 0) ?
                                                    <Image 
                                                        src={`${BASE_URL}/${websiteSetup?.image_content?.empty_cart}`}
                                                        alt="Empty cart"
                                                        className='mt-3'
                                                        width={200}
                                                        height={200}
                                                        sizes="(max-width: 768px) 200px, 200px"
                                                    /> :
                                                    addToCart?.map((data, index) => {
                                                        return (
                                                            <div key={`cart_item_${index}`}
                                                                 className="tf-mini-cart-item">
                                                                <div className="tf-mini-cart-image">
                                                                    <Link
                                                                        href={`/product-detail/${data.product.slug}`}>
                                                                        <Image
                                                                            src={`${BASE_URL}/${data.product.thumb_image}`}
                                                                            alt={data.product.name || "Product image"}
                                                                            width={80}
                                                                            height={80}
                                                                            sizes="(max-width: 768px) 80px, 80px"
                                                                        />
                                                                    </Link>
                                                                </div>
                                                                <div className="tf-mini-cart-info">
                                                                    <Link className="title link" href={`/product-detail/${data.product.slug}`}>{data.product.short_name}</Link>
                                                                    {
                                                                        data?.product?.is_flash_sale ? 
                                                                        <div className="price fw-6">{currency.icon}{(data.product?.flash_price * data.qty).toFixed(2)}</div> :
                                                                        <div className="price fw-6">{currency.icon}{(data.product?.offer_price * data.qty).toFixed(2)}</div>
                                                                    }
                                                                    <div className="tf-mini-cart-btns">
                                                                        <div className="wg-quantity small">
                                                                            <span className="btn-quantity minus-btn"
                                                                                  onClick={() => decrementQty(data.id)}>-</span>
                                                                            <input type="text" name="number"
                                                                                   value={data.qty || 1}
                                                                                   readOnly/>
                                                                            <span className="btn-quantity plus-btn"
                                                                                  onClick={() => incrementQty(data.id)}>+</span>
                                                                        </div>
                                                                        <div className="tf-mini-cart-remove"
                                                                            onClick={() => handleRemoveCart(data.id)}>Remove
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )
                                                    })
                                        }
                                    </div>
                                </div>
                            </div>
                            <div className="tf-mini-cart-bottom">
                                <div className="tf-mini-cart-tool">
                                </div>
                                <div className="tf-mini-cart-bottom-wrap">
                                    <div className="tf-cart-totals-discounts">
                                        <div className="tf-cart-total">Subtotal</div>
                                        <div className="tf-totals-total-value fw-6">{currency.icon}{subTotal} {currency.code}</div>
                                    </div>
                                    <div className="tf-mini-cart-line"></div>
                                    <div className="tf-mini-cart-view-checkout">
                                        <Link href="/shop-cart"
                                                 onClick={(e)=>{
                                                     e.stopPropagation();
                                                     router.push("/shop-cart")
                                                 }}
                                                 className="tf-btn btn-outline radius-3 link w-100 justify-content-center"  data-bs-dismiss="modal">View
                                            cart</Link>
                                        <button to="checkout"
                                            onClick={handleCheckout}
                                            className="tf-btn btn-fill animate-hover-btn radius-3 w-100 justify-content-center"  data-bs-dismiss="modal"><span>Check out</span></button>
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ShoppingCart;
