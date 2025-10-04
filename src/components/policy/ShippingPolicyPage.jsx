"use client";

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchShippingPolicyData } from '@/redux/slices/shippingPolicySlice';
import Preloader from '@/components/include/Preloader';

export default function ShippingPolicy() {

    const dispatch = useDispatch();
    const { shippingPolicy, loading } = useSelector((state) => state.shippingPolicy);

    useEffect(() => {
        dispatch(fetchShippingPolicyData());
    }, []);


    if(loading) {
        return <Preloader/>
    }

    return (
        <React.Fragment>
            <section className="flat-spacing-25">
                <div className="container">
                    <div className="tf-main-area-page"  dangerouslySetInnerHTML={{ __html: shippingPolicy?.shipping_policy }}></div>
                </div>
            </section>
        </React.Fragment>
    )
}
