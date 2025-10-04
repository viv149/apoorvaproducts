"use client";

import React, { useEffect, useMemo, useState } from 'react';
import { Col, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter, useSearchParams } from "next/navigation";
import { fetchOrders } from '@/redux/slices/orderSlice';
import { statuses } from '@/utils/Global';
import DateFormat from '@/utils/DateFormat';
import { currency } from '@/utils/Currency';

export default function Orders() {
    const dispatch = useDispatch();
    const { orders, loading } = useSelector((state) => state.orders);
    const [currentPage, setCurrentPage] = useState(1);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Get type from query param and safely map it to an orderDetailsId (or null)
    const typeParam = searchParams.get("type");
    const orderDetailsId = useMemo(() => {
        return statuses.find(status => status.name === typeParam)?.id ?? null;
    }, [typeParam]);

    useEffect(() => {
        dispatch(fetchOrders({ page: currentPage }));
    }, [dispatch, currentPage]);

    // Filter orders based on selected type (if present)
    const filteredOrders = useMemo(() => {
        if (orderDetailsId !== null) {
            return orders?.data?.filter(order => order.order_status === orderDetailsId) ?? [];
        }
        return orders?.data ?? [];
    }, [orders, orderDetailsId]);

    const handlePageChange = (page) => {
        if (page) {
            setCurrentPage(Number(page));
        }
    };

    const handleTabChange = (order_id) => {
        router.push(`/dashboard/orders/${order_id}`);
    };

    if (loading) {
        return <Spinner animation='border' />;
    }

    return (
        <React.Fragment>
            <Col lg="9">
                <div className="my-account-content account-order">
                    <div className="wrap-account-order">
                        <table>
                            <thead>
                                <tr>
                                    <th className="fw-6">Order</th>
                                    <th className="fw-6">Date</th>
                                    <th className="fw-6">Status</th>
                                    <th className="fw-6">Total</th>
                                    <th className="fw-6">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    filteredOrders.map(data => (
                                        <tr key={`orders-${data.id}`} className="tf-order-item">
                                            <td>#{data.order_id}</td>
                                            <td>{DateFormat(data.created_at)}</td>
                                            <td>
                                                <span className="text-capitalize">
                                                    {statuses.find(status => status.id === data.order_status)?.name}
                                                </span>
                                            </td>
                                            <td>
                                                {currency.icon} {data.total_amount.toFixed(2)} for {data.product_qty} items
                                            </td>
                                            <td>
                                                <button 
                                                    onClick={() => handleTabChange(data.order_id)} 
                                                    className="tf-btn btn-fill animate-hover-btn rounded-0 justify-content-center"
                                                >
                                                    <span>View</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <ul className="tf-pagination-wrap tf-pagination-list">
                        {orders?.links?.map((link, index) => {
                            const page = link.url ? new URL(link.url).searchParams.get("page") : null;
                            return (
                                <li
                                    key={index}
                                    className={link.active ? "active" : ""}
                                    onClick={() => page && handlePageChange(page)}
                                >
                                    <Link href="#" className="pagination-link">
                                        {link.label.replace("&laquo; Previous", "«").replace("Next &raquo;", "»")}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </Col>
        </React.Fragment>
    );
}
