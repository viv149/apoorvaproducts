"use client"
import { clearAuth } from '@/redux/slices/authSlice';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'
import Skeleton from 'react-loading-skeleton';
import { useDispatch, useSelector } from 'react-redux';

export default function DashboardTabs() {
    const dispatch = useDispatch();
    const pathname = usePathname();
    const router = useRouter();
    const { loading } = useSelector((state) => state.auth);


    const handleLogout = () => {
        dispatch(clearAuth());
        router.push("/login");
    };

    if (loading) {
        return <Skeleton height={50} count={3} />;
    }

    return (
        <React.Fragment>
            <ul className="my-account-nav nav flex-column nav-pills">
                <li className="nav-item">
                  <Link href="/dashboard"
                    className={`my-account-nav-item ${pathname === "/dashboard" ? "active" : ""}`}
                  >
                    Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/dashboard/orders"
                    className={`my-account-nav-item ${pathname === "/dashboard/orders" ? "active" : ""}`}
                  >
                    Orders
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/dashboard/address"
                    className={`my-account-nav-item ${pathname === "/dashboard/address" ? "active" : ""}`}
                  >
                    Address
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="/dashboard/password-change"
                    className={`my-account-nav-item ${pathname === "/dashboard/password-change" ? "active" : ""}`}
                  >
                    Change Password 
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="my-account-nav-item" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
            </ul>
        </React.Fragment>
    )
}
