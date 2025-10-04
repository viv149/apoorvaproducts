"use client";
import { fetchShowOrder } from '@/redux/slices/orderShowSlice';
import { currency } from '@/utils/Currency';
import { BASE_URL } from '@/utils/Global';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useReactToPrint } from 'react-to-print';
import InvoiceElement from './InvoiceElement';

const Invoice = ({ orderId }) => {
    const dispatch = useDispatch();
    const { order, loading } = useSelector((state) => state.order);
    const { websiteSetup } = useSelector((state) => state.websiteSetup);

    useEffect(() => {
        if (orderId) {
            dispatch(fetchShowOrder(orderId));
        }
    }, [dispatch, orderId]);
    

    if (!order) return null;
    
    return (
        <InvoiceElement 
            order={order}
            websiteSetup={websiteSetup}
        />
    );
};

export default Invoice;
