"use client"

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import {toast} from "react-toastify";
import { Spinner } from 'react-bootstrap';
import { applyCoupon, fetchCouponData } from '@/redux/slices/couponSlice';
import { fetchCheckout } from '@/redux/slices/checkoutSlice';
import { fetchAddresses } from '@/redux/slices/addresSlice';
import { fetchCountryData } from '@/redux/slices/Location';
import { showConfirm, showError } from '@/utils/sweetalertManage';
import { checkPostalCode } from '@/utils/CheckPostalCode';
import { API_URL, BASE_URL } from '@/utils/Global';
import axiosInstance from '@/utils/AxiosSetting';
import { currency } from '@/utils/Currency';
import CouponList from './CouponList';
import authGuard from '../Middleware/isAuth';
import Address from './Address';
import Swal from 'sweetalert2';
import { clearCart } from '@/redux/slices/addToCartSlice';
import Image from 'next/image';

const Checkout = () => {

    const router = useRouter();
    const dispatch = useDispatch();

    const { flashSale, } = useSelector(state => state.flashSale);
    const { addresses } = useSelector((state) => state.address);
    const{ 
        cartProducts, 
        shippings, 
        couponOffer, 
        razorpayPaymentInfo, 
        subtotal, 
        coupon_price, 
        total_price, 
        loading 
    } = useSelector(state => state.checkout);

    useEffect(() => {
        dispatch(fetchCouponData());
    },[]);

    
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
    const [selectedAddress, setSelectedAddress] = useState(null); // Store address to edit
    const [shippingFee, setShippingFee] = useState(0);
    const [agreeTerms, setAgreeTerms] = useState(false);
    const [shippingMethod, setShippingMethod] = useState();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [couponCode, setCouponCode] = useState(''); // Input field for coupon


    const getProductPrice = (product) => {
        return flashSale?.offer && product?.is_flash_sale
        ? product.flash_price
        : product.offer_price;
    };

    useEffect(() => {
        dispatch(fetchCheckout(couponCode));
    },[])

    const handlePaymentChange = (e) => {
        setSelectedPaymentMethod(e.target.id);
    };

    const handleApplyCoupon = async () => {
        if (couponCode) {
            try {
                // Dispatch the action to apply the coupon
                const response = await dispatch(applyCoupon(couponCode)).unwrap();
                // If successful, fetch updated checkout details
                await dispatch(fetchCheckout(couponCode));
    
                // Display success message
                toast.success(response.message || 'Coupon applied successfully!');
            } catch (error) {
                // Display error message from API
                const errorMessage = error || 'Failed to apply coupon. Please try again.';
                toast.error(errorMessage);
            }
        } else {
            toast.error('Please enter a coupon code.');
        }
    };

    useEffect(() => {
        if (addresses?.length > 0) {

            // Scroll to top smoothly when addresses change (add/update/delete)
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            });
            // If there's no selected address or the selected address was deleted/edited
            const updatedAddress = addresses.find(addr => addr.id === selectedAddress?.id);
        
            if (updatedAddress) {
                setSelectedAddress(updatedAddress); // Keep selection if address still exists
            } else {
                const defaultAddress = addresses.find(addr => addr.default_shipping === 1) || addresses[0];
                setSelectedAddress(defaultAddress); // Fallback to default or first address
            }
        } else {
          setSelectedAddress(null); // No addresses at all
        }
    }, [addresses]);
      
    console.log("Address", addresses);

    // Calculate shipping fee based on selected address and product quantity
    useEffect(() => {
        if (selectedAddress && cartProducts.length > 0) {
            const totalQuantity = cartProducts.reduce((sum, item) => sum + item.qty, 0);
             // Find matching shipping based on city_id and quantity conditions
            const matchingShipping = shippings.find(shipping =>
                shipping.city_id === selectedAddress.city_id &&
                totalQuantity >= parseInt(shipping.condition_from) &&
                (parseInt(shipping.condition_to) === -1 || totalQuantity <= parseInt(shipping.condition_to))
            );

            if (matchingShipping) {
                setShippingFee(matchingShipping.shipping_fee);
                setShippingMethod(matchingShipping.id);
            } else {
                 // Fallback to shipping with city_id 0 and matching quantity conditions
                const fallbackShipping = shippings.find(shipping =>
                    shipping.city_id === 0 &&
                    totalQuantity >= parseInt(shipping.condition_from) &&
                    (parseInt(shipping.condition_to) === -1 || totalQuantity <= parseInt(shipping.condition_to))
                );

                if (fallbackShipping) {
                    setShippingFee(fallbackShipping.shipping_fee);
                    setShippingMethod(fallbackShipping.id);
                } else {
                    setShippingFee(0); // Default to no shipping fee if no shipping method applies
                }
            }
        }
    }, [selectedAddress, cartProducts, shippings]);


   
    

    // Handle order placement
    const handleOrderSubmit = async (e) => {
        e.preventDefault();

        if (!selectedAddress) {
            showError("Please select an address.");
            return;
        }
        if (!selectedPaymentMethod) {
            showError("Please select any Payment method.");
            return;
        }

        if (!agreeTerms) {
            showError("Please agree to the terms and conditions.");
            return;
        }

        if (!shippingMethod) {
            showError("No valid shipping method available for the selected address.");
            return;
        }

        const isPostalCodeValid = await checkPostalCode(selectedAddress.postal_code);
        if (!isPostalCodeValid) {
            return; // Stop checkout process if postal code is not deliverable
        }

        setIsSubmitting(true); // Set loading state to true when submitting starts

        Swal.fire({
            title: 'Processing Payment...',
            text: 'Please wait while we process your payment.',
            icon: 'info',
            showConfirmButton: false,
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        try {
            console.log("selectedAddress", selectedAddress);
            if (selectedPaymentMethod === 'cod') {
                // Send Cash on Delivery request
                const codData = {
                    shipping_address_id: selectedAddress.id,
                    billing_address_id: selectedAddress.id,  // Assuming the same address is used for billing
                    shipping_method_id: shippingMethod, // use appropriate shipping method ID
                    coupon: couponOffer?.code,
                };

                // const response = await axiosInstance.post(`${API_URL}/user/checkout/cash-on-delivery`, codData);
                
                const response = await axiosInstance.post(`${API_URL}/user/checkout/cash-on-delivery`, codData);

                const { order_id } = response.data;

                showConfirm(response?.data?.message || "Order placed successfully!");
                dispatch(clearCart()); // Clear the cart after successful order placement
                // Redirect to the invoice page after a successful COD order
                router.push(`/dashboard/orders/${order_id}`);

            } else if(selectedPaymentMethod === 'razorpay'){

                // Step 1: Call the API to get Razorpay order details
                const url = `${API_URL}/user/checkout/razorpay-order?shipping_method_id=${parseInt(shippingMethod)}&coupon=${couponOffer.code}`;
                let response
                
                try{
                    response =  await axiosInstance.get(url);
                } catch(err){
                    err.response.data.message ? toast.error(err.response.data.message) :toast.error(err.message)
                }

                const { order_id, amount } = response.data;
                if (!order_id || !amount) {
                    toast.error("Failed to create Razorpay order. Please try again.");
                    return;
                }


                if (order_id && amount && razorpayPaymentInfo) {
                    // Step 2: Initialize Razorpay
                    const options = {
                        key: razorpayPaymentInfo.key, // Razorpay API key from the backend
                        amount: amount * 100, // Amount in paise
                        currency: razorpayPaymentInfo.currency_code, //INR
                        name: razorpayPaymentInfo.name, // Indian Rupees
                        description: "Payment for your order",
                        order_id: order_id, // Razorpay order ID
                        prefill: {
                            name: selectedAddress.name,
                            email: selectedAddress.email,
                            contact: selectedAddress.phone,
                        },
                        handler: async function (response) {
                            // Step 3: Handle successful payment
                            const paymentVerificationUrl = `${API_URL}/user/checkout/razorpay-verify`;
                            const verificationData = {
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                                // billing_address_id: selectedAddress?.id,
                                shipping_method_id: shippingMethod,
                                billing_address_id: selectedAddress?.id,
                                shipping_address_id: selectedAddress?.id,
                                coupon: couponOffer.code,
                            };

                            try {
                                const verificationResponse = await axiosInstance.post(paymentVerificationUrl, verificationData);

                                showConfirm(verificationResponse.data?.message || "Payment successful! Redirecting to order summary...");
                                dispatch(clearCart());
                                router.push(`/dashboard/orders`);
                            } catch (verificationError) {
                                showError("Payment verification failed. Please contact support.");
                            }
                        },
                        theme: {
                            color: "#3399cc",
                        },
                    };

                        if (typeof window !== "undefined") {
                            const razorpay = new window.Razorpay(options);
                            razorpay.open();
                            
                            razorpay.on("payment.failed", function (response) {
                            console.error("Payment Failed:", response.error);
                            showError("Payment failed. Please try again.");
                            });
                        }
                    } else {
                        showError("Failed to create Razorpay order. Please try again.");
                    }

                    }
                } catch (error) {
                    showError(error.message || "Failed to place order. Please try again.");
                }finally {
                    setIsSubmitting(false); // Reset loading state after submission completes
                }
    };


    return (
        <React.Fragment>
            <section className="flat-spacing-11">
                <div className="container">
                    {
                        loading ? <div className="position-relative"><div className="spinner-overlay"><Spinner/></div></div> :
                        <div className="tf-page-cart-wrap layout-2">
                            
                            <Address  
                                selectedAddress={selectedAddress} 
                                setSelectedAddress={setSelectedAddress} 
                            />

                            <div className="tf-page-cart-footer">
                                <div className="tf-cart-footer-inner">
                                    <h5 className="fw-5 mb_20">Your order</h5>
                                    <form className="tf-page-cart-checkout widget-wrap-checkout"  onSubmit={handleOrderSubmit}>
                                        <ul className="wrap-checkout-product">
                                        {
                                            cartProducts?.map((data, index) => (
                                                <li key={`cartProduct-${index}`} className="checkout-product-item">
                                                    <figure className="img-product">
                                                        <Image 
                                                            src={`${BASE_URL}/${data.product.thumb_image}`} 
                                                            alt={data.product.name || "Product image"}
                                                            width={80}
                                                            height={80}
                                                            sizes="(max-width: 768px) 80px, 80px"
                                                        />
                                                        <span className="quantity">{data.qty}</span>
                                                    </figure>
                                                    <div className="content">
                                                        <div className="info">
                                                            <p className="name">{data.product.short_name}</p>
                                                        </div>
                                                        <span className="price">{currency.icon}{ (getProductPrice(data.product) * data.qty).toFixed(2)}</span>
                                                    </div>
                                                </li>
                                            ))
                                        }
                                        </ul>
                                        <div className="coupon-box">
                                            <input
                                                type="text"
                                                name="coupon"
                                                placeholder="Discount code"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value)}
                                                disabled={loading}
                                            />
                                            <button
                                                type="button"
                                                className="tf-btn btn-sm radius-3 btn-fill btn-icon animate-hover-btn"
                                                onClick={handleApplyCoupon}
                                                disabled={loading}
                                            > { loading ? 'Applying...' : 'Apply' }
                                            </button>
                                        </div>
                                        <div className="tf-cart-tax m-0">view all <Link href='#' data-bs-target="#coupon_code" data-bs-toggle="modal" >coupons</Link></div>
                                    
                                        <div className="d-flex justify-content-between line pb_20">
                                            <p className="fw-5">Sub Total</p>
                                            <p className="total fw-5">{currency.icon}{subtotal.toFixed(2)}</p>
                                        </div>
                                        {couponOffer?.discount && (
                                            <div className="d-flex justify-content-between line pb_20">
                                                <p className="fw-5 text-success">Discount ({couponOffer.code})</p>
                                                <p className="total text-success fw-5">- {currency.icon}{coupon_price.toFixed(2)}</p>
                                            </div>
                                        )}
                                        <div className="d-flex justify-content-between line pb_20">
                                            <Link href="#" className="text-danger fw-5">Shipping</Link>
                                            <p className="total text-danger fw-5">{shippingFee.toFixed(2)}</p>
                                        </div>
                                        <div className="d-flex justify-content-between line pb_20">
                                            <h6 className="fw-5">Total</h6>
                                            <h6 className="total fw-5">{currency.icon}{ (total_price + shippingFee).toFixed(2)}</h6>
                                        </div>
                                        <div className="wd-check-payment">
                                            <div className="fieldset-radio mb_20">
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    id="razorpay"
                                                    className="tf-check"
                                                    checked={selectedPaymentMethod === 'razorpay'}
                                                    onChange={handlePaymentChange}
                                                />
                                                <label htmlFor="razorpay">Online bank payment</label>
                                            </div>
                                            <div className='bank-option'>
                                                {/* <PaymentOptions/> */}
                                            </div>
                                            <div className="fieldset-radio mb_20">
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    id="cod"
                                                    className="tf-check"
                                                    checked={selectedPaymentMethod === 'cod'}
                                                    onChange={handlePaymentChange}
                                                />
                                                <label htmlFor="cod">Cash on delivery</label>
                                            </div>
                                            <hr />
                                            <div className="box-checkbox fieldset-radio mb_20">
                                                <input  type="checkbox"
                                                    id="check-agree"
                                                    className="tf-check"
                                                    checked={agreeTerms}
                                                    onChange={() => setAgreeTerms(!agreeTerms)}/>
                                                <label htmlFor="check-agree" className="text_black-2">I have read and agree to the website <Link href="/terms-conditions" className="text-decoration-underline">terms and conditions</Link>.</label>
                                            </div>
                                        </div>
                                        <button
                                            type='submit'
                                            className="tf-btn radius-3 btn-fill btn-icon animate-hover-btn justify-content-center"
                                            disabled={isSubmitting}
                                            >
                                            { isSubmitting ? "Placing Order..." : "Place Order" }
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    }
                </div>
            </section>
            <CouponList setCouponCode={setCouponCode} />
        </React.Fragment>
  )
}

export default authGuard(Checkout);