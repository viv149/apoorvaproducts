import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { BASE_URL } from '@/utils/Global';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useWishlist } from '@/hooks/useWishlist';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';


export default function ProductCard({inCart, inWishlist, data}) {

    const navigate = useRouter();
    const dispatch = useDispatch();
    const { isLoggedIn } = useSelector(state => state.auth);
    const { websiteSetup } = useSelector(state => state.websiteSetup);
    const { handleCartListToggle } = useAddToCart(); // No longer needs productId as a parameter
    const { handleWishlistToggle } = useWishlist();
    const { flashSale } = useSelector(state => state.flashSale);

    const handleAddToCart = async (productId) => {
        if (isLoggedIn) {
            await handleCartListToggle(productId);
            // showConfirm(isProductInCartlist(productId) ? "Removed from cart" : "Added to cart");
        } else {
            navigate('/login'); // Redirect to login if not logged in
        }
    };


    return (
        <div className="card-product style-8 mb_30">
            <div className="card-product-wrapper">
                <Link href={`/products/${data.slug}`} className="product-img">
                    <Image 
                        className="lazyload img-product" 
                        data-src={`${BASE_URL}/${data.thumb_image}`} 
                        src={`${BASE_URL}/${data.thumb_image}`} 
                        alt={data.name || "Product image"}
                        width={300}
                        height={300}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <Image 
                        className="lazyload img-hover" 
                        data-src={`${BASE_URL}/${data.thumb_image}`} 
                        src={`${BASE_URL}/${data.thumb_image}`} 
                        alt={data.name || "Product image"}
                        width={300}
                        height={300}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </Link>
                <div className="list-product-btn absolute-2">
                    <button onClick={() => handleAddToCart(data.id)} className={`box-icon ${inCart ? 'text-danger' : 'bg-white'} quick-add tf-btn-loading`}>
                        <span className={inCart ? "icon icon-bag text-danger" : "icon icon-bag"}></span>
                        <span className="tooltip">{inCart ? "Remove from cart" : "Add to cart"}</span>
                    </button>

                    <button onClick={() => handleWishlistToggle(data.id)}  className={`box-icon  ${inWishlist ? 'bg-red' : 'bg-white'} wishlist btn-icon-action`}>
                        <span className={inWishlist ? "icon icon-heart-fill text-danger" : "icon icon-heart"}></span>
                        <span className="tooltip">{inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}</span>
                    </button>
                </div>
                {
                    data?.is_flash_sale ? 
                    <div class="on-sale-wrap text-end">
                        <div class="on-sale-item pre-order bg-danger">Flash Sale {flashSale?.offer}%</div>
                    </div> : null
                }
                <div className="card-product-info">
                    <Link href={`/products/${data?.slug}`} className="title link">{data.name}</Link>
                    <span className='price'>MRP: 
                    {
                        data?.is_flash_sale ? `${websiteSetup?.setting.currency_icon}${data?.offer_price}` : `${websiteSetup?.setting.currency_icon}${data?.price}`
                    }
                    </span>
                    
                    <span className="price">Offer price: 
                    {
                        data?.is_flash_sale ?  `${websiteSetup?.setting.currency_icon} ${data?.flash_price.toFixed(2)}` : `${websiteSetup?.setting.currency_icon} ${data.offer_price}`
                    }
                    </span>
                </div>
            </div>
        </div>
        
    )
}
