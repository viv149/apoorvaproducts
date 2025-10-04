import React from 'react';
import { Card } from 'react-bootstrap';
import Link from 'next/link';
import "../../css_files/dashboard.css";


export default function DashboardCard({ title, count, type, variant }) {

    return (
        <React.Fragment>
            <Link href={`/dashboard/orders?type=${type}`}  passHref>
                <Card className="dashboard-card">
                    <Card.Body>
                        <Card.Title>
                        <Link href={`/dashboard/orders?type=${type}`} className={`order-status-title text-${variant}`}>
                            {title}
                        </Link>
                        </Card.Title>
                        <div className="top-reviews">
                            <div className="tab-reviews-heading">
                                <div className="top">
                                    <div className="text-center">
                                        <h1 className={`number fw-6 text-${variant}`}>{count}</h1>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card.Body>
                </Card>
            </Link>
        </React.Fragment>
    )
}
