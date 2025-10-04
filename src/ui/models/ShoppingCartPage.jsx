"use client";

import React, { useEffect, useMemo } from 'react'
import { Container, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Skeleton from 'react-loading-skeleton'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { fetchAddToCart } from '@/redux/slices/addToCartSlice';
import { fetchCountryData } from '@/redux/slices/Location';
import { fetchFlashSale } from '@/redux/slices/flashSaleSlice';
import { useAddToCart } from '@/hooks/useAddToCart';
import { BASE_URL } from '@/utils/Global';
import CheckDelivery from '../CheckDelivery';
import { currency } from '@/utils/Currency';
import ShippingPolicy from './ShippingPolicy';
import Image from 'next/image';



export default function ShoppingCartPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { addToCart, loading } = useSelector(state => state.addToCart);
  const { isLoggedIn } = useSelector(state => state.auth);
  const { handleRemoveCart, incrementQty, decrementQty } = useAddToCart(isLoggedIn);
  const { websiteSetup } = useSelector((state) => state.websiteSetup);
  const { flashSale } = useSelector(state => state.flashSale);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchAddToCart());
      dispatch(fetchCountryData());
      dispatch(fetchFlashSale());
    }
  }, [isLoggedIn])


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
    <React.Fragment>
      <section className="flat-spacing-11">
        <Container>
          <div className="tf-page-cart-wrap">
            {
              loading ? <div className='position-relative'><div className="spinner-overlay"><Spinner /></div></div> :
                <div className="tf-page-cart-item">
                  <form >
                    <table className="tf-table-page-cart">
                      <thead>
                        <tr>
                          <th>Product</th>
                          <th>Price</th>
                          <th>Quantity</th>
                          <th>Total</th>
                        </tr>
                      </thead>

                      {/* <tbody>
                      {
                        loading ? <Skeleton count={2} height={100}/> :
                        (addToCart?.length === 0) ? 
                          <div className="text-center mt-3">
                            <img src={`${BASE_URL}/${image_content?.empty_cart}`} alt="Empty Cart"/>
                            <p>Your cart is empty. Browse products to add items to your cart!</p>
                          </div> :
                          addToCart?.map((data,index) => {
                          return (
                            <tr key={`cart-${index}`} className="tf-cart-item file-delete">
                              <td className="tf-cart-item_product">
                                <Link href={`/product-detail/${data.product.slug}`} className="img-box">
                                  <img src={`${BASE_URL}/${data.product.thumb_image}`} alt="img-product"/>
                                </Link>
                                <div className="cart-info">
                                  <Link href={`/product-detail/${data.product.slug}`} className="cart-title link">{data.product.short_name}</Link>
                                    <span className="remove-cart link remove" onClick={() => handleRemoveCart(data.id)}>Remove</span>
                                </div>
                              </td>
                              <td className="tf-cart-item_total" cart-data-title="Total">
                                <div className="cart-total">
                                  {setting ? setting.currency_icon : currency.icon}
                                  {getProductPrice(data.product)}
                                </div>
                              </td>
                              <td className="tf-cart-item_quantity" cart-data-title="Quantity">
                                <div className="cart-quantity">
                                  <div className="wg-quantity">
                                    <span className="btn-quantity minus-btn" onClick={() => decrementQty(data.id)} aria-label="Decrease Quantity">
                                      <svg className="d-inline-block" width="9" height="1" viewBox="0 0 9 1" fill="currentColor"><path d="M9 1H5.14286H3.85714H0V1.50201e-05H3.85714L5.14286 0L9 1.50201e-05V1Z"></path></svg>
                                    </span>
                                    <input type="text" name="number" value={data.qty} readOnly/>
                                    <span className="btn-quantity plus-btn" onClick={() => incrementQty(data.id)} aria-label="Increase Quantity">
                                      <svg className="d-inline-block" width="9" height="9" viewBox="0 0 9 9" fill="currentColor"><path d="M9 5.14286H5.14286V9H3.85714V5.14286H0V3.85714H3.85714V0H5.14286V3.85714H9V5.14286Z"></path></svg>
                                    </span>
                                  </div>
                                </div>
                              </td>
                              <td className="tf-cart-item_total" cart-data-title="Total">
                                <div className="cart-total">{ setting ? setting.currency_icon : currency.icon }{(getProductPrice(data.product) * data.qty).toFixed(2)}</div>
                              </td>
                            </tr>
                          )
                        })
                      }
                      </tbody> */}

                      <tbody>
                        {
                          loading ? (
                            <tr>
                              <td colSpan="4">
                                <Skeleton count={2} height={100} />
                              </td>
                            </tr>
                          ) : (addToCart?.length === 0) ? (
                            <tr>
                              <td colSpan="4" className="text-center mt-3">
                                <Image 
                                  src={`${BASE_URL}/${websiteSetup?.image_content?.empty_cart}`} 
                                  alt="Empty Cart" 
                                  width={200}
                                  height={200}
                                  sizes="(max-width: 768px) 200px, 200px"
                                />
                                <p>Your cart is empty. Browse products to add items to your cart!</p>
                              </td>
                            </tr>
                          ) : (
                            addToCart?.map((data, index) => (
                              <tr key={`cart-${index}`} className="tf-cart-item file-delete">
                                <td className="tf-cart-item_product">
                                  <Link href={`/product-detail/${data.product.slug}`} className="img-box">
                                    <Image 
                                      src={`${BASE_URL}/${data.product.thumb_image}`} 
                                      alt={data.product.name || "Product image"} 
                                      width={100}
                                      height={100}
                                      sizes="(max-width: 768px) 100px, 100px"
                                    />
                                  </Link>
                                  <div className="cart-info">
                                    <Link href={`/product-detail/${data.product.slug}`} className="cart-title link">{data.product.short_name}</Link>
                                    <span className="remove-cart link remove" onClick={() => handleRemoveCart(data.id)}>Remove</span>
                                  </div>
                                </td>
                                <td className="tf-cart-item_total" cart-data-title="Total">
                                  <div className="cart-total">
                                    {websiteSetup ? websiteSetup?.setting.currency_icon : currency.icon}
                                    {getProductPrice(data.product)}
                                  </div>
                                </td>
                                <td className="tf-cart-item_quantity" cart-data-title="Quantity">
                                  <div className="cart-quantity">
                                    <div className="wg-quantity">
                                      <span className="btn-quantity minus-btn" onClick={() => decrementQty(data.id)} aria-label="Decrease Quantity">
                                        <svg className="d-inline-block" width="9" height="1" viewBox="0 0 9 1" fill="currentColor"><path d="M9 1H5.14286H3.85714H0V1.50201e-05H3.85714L5.14286 0L9 1.50201e-05V1Z"></path></svg>
                                      </span>
                                      <input type="text" name="number" value={data.qty} readOnly />
                                      <span className="btn-quantity plus-btn" onClick={() => incrementQty(data.id)} aria-label="Increase Quantity">
                                        <svg className="d-inline-block" width="9" height="9" viewBox="0 0 9 9" fill="currentColor"><path d="M9 5.14286H5.14286V9H3.85714V5.14286H0V3.85714H3.85714V0H5.14286V3.85714H9V5.14286Z"></path></svg>
                                      </span>
                                    </div>
                                  </div>
                                </td>
                                <td className="tf-cart-item_total" cart-data-title="Total">
                                  <div className="cart-total">{websiteSetup ? websiteSetup?.setting.currency_icon : currency.icon}{(getProductPrice(data.product) * data.qty).toFixed(2)}</div>
                                </td>
                              </tr>
                            ))
                          )
                        }
                      </tbody>

                    </table>

                  </form>
                </div>
            }
            <div className="tf-page-cart-footer">
              <div className="tf-cart-footer-inner">
                <div className="tf-page-cart-checkout">
                  <CheckDelivery />

                  <div className="tf-cart-totals-discounts">
                    <h3>Subtotal</h3>
                    <span className="total-value">{websiteSetup ? websiteSetup?.setting.currency_icon : currency.icon}{subTotal.toFixed(2)} {currency.code}</span>
                  </div>
                  <p className="tf-cart-tax">
                    Taxes and <Link href='#' data-bs-target="#shipping_policy" data-bs-toggle="modal">shipping</Link>  calculated at checkout
                  </p>

                  <div className="cart-checkout-btn">
                    <button onClick={handleCheckout} className="tf-btn w-100 btn-fill animate-hover-btn radius-3 justify-content-center">
                      <span>Check out</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="tf-product-info-delivery-return">
                <div className="row">
                  <div className="col-xl-12 col-12 mt-3">
                    <div className="tf-product-delivery">
                      <div className="icon">
                        <i className="icon-delivery-time"></i>
                      </div>
                      <p>Estimate delivery times: <span className="fw-7">12-26 days</span> (India).</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <ShippingPolicy/>
    </React.Fragment>
  )
}
