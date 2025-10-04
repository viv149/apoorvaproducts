import homeSlice from '../slices/homeSlice';
import flashSaleSlice from '../slices/flashSaleSlice';
import websiteSetupSlice from '../slices/setupSlice';
import wishlistSlice from '../slices/wishlistSlice';
import addToCartSlice from '../slices/addToCartSlice';
import authSlice from '../slices/authSlice';
import productSlice from '../slices/productSlice';
import productDetailsSlice from '../slices/productDetailsSlice';
import returnPolicySlice from '../slices/returnPolicySlice';
import blogSlice from '../slices/blogSlice';
import contactSlice from '../slices/contactSlice';
import privacyPolicySlice from '../slices/policySlice';
import shippingPolicySlice from '../slices/shippingPolicySlice';
import termsConditionSlice from '../slices/termConditionSlice';
import faqSlice from '../slices/faqSlice';
import dashboardSlice from '../slices/dashboardSlice';
import orderSlice from '../slices/orderSlice';
import addressSlice from '../slices/addresSlice';
import locationSlice from '../slices/Location';
import updatePasswordSlice from '../slices/updatePasswordSlice';
import orderShowSlice from '../slices/orderShowSlice';
import cancelOrderSlice from '../slices/cancelOrderSlice';
import deliverySlice from '../slices/deliverySlice';
import checkoutSlice from '../slices/checkoutSlice';
import couponSlice from '../slices/couponSlice';
import { configureStore } from '@reduxjs/toolkit';


const store = configureStore({
    reducer: {
        home: homeSlice,
        flashSale: flashSaleSlice,
        websiteSetup: websiteSetupSlice,
        wishlist: wishlistSlice,
        addToCart: addToCartSlice,
        auth: authSlice,
        product: productSlice,
        productDetail: productDetailsSlice,
        returnPolicy: returnPolicySlice,
        blog: blogSlice,
        contact: contactSlice,
        privacyPolicy: privacyPolicySlice,
        shippingPolicy: shippingPolicySlice,
        termsConditions: termsConditionSlice,
        faq: faqSlice,
        dashboard: dashboardSlice,
        orders: orderSlice,
        address: addressSlice,
        location: locationSlice,
        updatePassword: updatePasswordSlice,
        order: orderShowSlice,
        cancelOrder: cancelOrderSlice,
        delivery: deliverySlice,
        checkout: checkoutSlice,
        coupon: couponSlice,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
            },
        }),
    devTools: process.env.NODE_ENV !== 'production',
});

export default store;