"use client";

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReturnPolicyData } from '@/redux/slices/returnPolicySlice';
import Preloader from '@/components/include/Preloader';

export default function ReturnPolicyPage() {

    const dispatch = useDispatch();
    const { returnPolicy, loading } = useSelector((state) => state.returnPolicy);

    useEffect(() => {
        dispatch(fetchReturnPolicyData());
    }, []);


    if(loading) {
        return <Preloader/>
    }

    return (
        <React.Fragment>
            <section className="flat-spacing-25">
                <div className="container">
                    <div className="tf-main-area-page"  dangerouslySetInnerHTML={{ __html: returnPolicy?.return_policy }}></div>
                </div>
            </section>
        </React.Fragment>
    )
}
