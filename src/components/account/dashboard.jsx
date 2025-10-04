"use client"

import React, { useEffect } from 'react';
import { Col, Row } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import DashboardCard from './DashboardCard';
import { 
    fetchCompleteOrders, 
    fetchDeclinedOrders, 
    fetchPendingOrders 
} from '@/redux/slices/dashboardSlice';
import authGuard from '../../Middleware/isAuth';

export const dynamic = "force-dynamic"; // This is a client component

const DashboardPage = () => {
    const dispatch = useDispatch();
    const { user, loading } = useSelector(state => state.auth);
    const { pendingOrders, completeOrders, declinedOrders } = useSelector((state) => state.dashboard);



    // Load data based on current tab and page
    useEffect(() => {
        dispatch(fetchPendingOrders(1)); // Fetch the first page for counts
        dispatch(fetchCompleteOrders(1));
        dispatch(fetchDeclinedOrders(1));
    }, [dispatch]);

    if (loading) {
        return <Skeleton height={50} count={3} />;
    }

    return (
        <React.Fragment>
            {/* Content area for the selected tab */}
            <div className="col-lg-9">
                <div className="tab-content" id="v-pills-tabContent">
                    <Col lg="9">
                        <div className="my-account-content account-dashboard">
                            <div className="mb_60">
                                <h5 className="fw-5 mb_20">Hello {user && user.name ? user.name.split(',')[0] : "User"}</h5>

                            </div>
                        </div>
                        <Row>
                            <Col sm="12" md="4" lg="4">
                                <DashboardCard
                                    title="Pending Orders"
                                    count={pendingOrders?.data?.data?.length}
                                    type="pending"
                                    variant="warning"
                                />
                            </Col>
                            <Col sm="12" md="4" lg="4">
                                <DashboardCard
                                    title="Complete Orders"
                                    count={completeOrders?.data?.data?.length}
                                    type="complete"
                                    variant="success"
                                />
                            </Col>
                            <Col sm="12" md="4" lg="4">
                                <DashboardCard
                                    title="Cancel Orders"
                                    count={declinedOrders?.data?.data?.length}
                                    type="cancel"
                                    variant="danger"
                                />
                            </Col>
                        </Row>
                    </Col>
                </div>
            </div>
        </React.Fragment>
    );
}

export default authGuard(DashboardPage);