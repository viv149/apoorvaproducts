"use client";

import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPolicyData } from '@/redux/slices/policySlice';
import Preloader from '@/components/include/Preloader';

export default function PrivacyPage() {

    const dispatch = useDispatch();
    const {privacyPolicy, loading, error} = useSelector((state) => state.privacyPolicy);

    useEffect(() => {
        dispatch(fetchPolicyData());
    }, []);


    if(loading) {
        return <Preloader/>
    }

    return (
        <React.Fragment>
            <section className="flat-spacing-25">
                <div className="container">
                    <div className="tf-main-area-page"  dangerouslySetInnerHTML={{ __html: privacyPolicy?.privacy_policy }}></div>
                </div>
            </section>
        </React.Fragment>
    )
}
