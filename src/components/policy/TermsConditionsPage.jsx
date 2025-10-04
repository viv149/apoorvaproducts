"use client";

import Preloader from '@/components/include/Preloader';
import { fetchTermsData } from '@/redux/slices/termConditionSlice';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';

export default function TermAndCondition() {
    
    const dispatch = useDispatch();
    const { termsConditions, loading } = useSelector((state) => state.termsConditions);

    useEffect(() => {
        dispatch(fetchTermsData());
    }, []);


    if(loading) {
        return <Preloader/>
    }


    return (
    <React.Fragment>

        <section className="flat-spacing-25">
            <div className="container">
                <div className="tf-main-area-page"  dangerouslySetInnerHTML={{ __html: termsConditions?.terms_and_condition }}></div>
            </div>
        </section>
    </React.Fragment>
  )
}
