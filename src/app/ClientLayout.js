"use client";

import Footer from "@/components/include/Footer";
import GoTop from "@/components/include/GoTop";
import HeaderLayout from "@/components/include/Header/HeaderLayout";
import Preloader from "@/components/include/Preloader";
import ScrollToTop from "@/components/include/ScrollToTop";
import { fetchAddToCart } from "@/redux/slices/addToCartSlice";
import { setWebsiteSetup } from "@/redux/slices/setupSlice";
import { fetchWishlist } from "@/redux/slices/wishlistSlice";
import CanvaSearch from "@/ui/models/CanvaSearch";
import MobileMenu from "@/ui/models/MobileMenu";
import Profile from "@/ui/models/Profile";
import ShoppingCart from "@/ui/models/ShoppingCart";
import { API_URL } from "@/utils/Global";
import axios from "axios";
import { getCookie, setCookie } from "cookies-next";
import Script from "next/script";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";

export default function ClientLayout({ children }) {
    const dispatch = useDispatch();
    const { websiteSetup } = useSelector((state) => state.websiteSetup);
    const [loading, setLoading] = useState(true);
    const [openMobile, setOpenMobile] = useState(false);
    const [gtagId, setgTagId] = useState(null);
    const [fbPixexl, setFbPixel] = useState(null);
    const [popupView, setPopupView] = useState("login");

    const fetchWebsiteApi = React.useCallback(() => {
        fetch(`${process.env.NEXT_PUBLIC_APP_BASE_URL}/api/website-setup`, {
            headers: { Accept: "application/json" },
        })
        .then((res) => res.json())
        .then((data) => {
            dispatch(setWebsiteSetup(data));
            setCookie("websiteSetup", JSON.stringify(data)); // 🔄 overwrite with latest data
            if (data) {
                setgTagId(data.googleAnalytic?.analytic_id);
                setFbPixel(data.facebookPixel);
            }
        })
        .catch((error) => {
            console.log("Fetch error:", error);
        });

        dispatch(fetchWishlist());
    }, [dispatch]);

    useEffect(() => {
        const timer = setTimeout(() => {
        setLoading(false);
        }, 1000); // 1 second delay
        return () => clearTimeout(timer); // Cleanup timer when component unmounts
    }, []);

    useEffect(() => {
        const cachedData = getCookie("websiteSetup");

        console.log("Retrieved cookie data:", cachedData);
        if (cachedData && cachedData !== "undefined") {
            try {
                dispatch(setWebsiteSetup(JSON.parse(cachedData)));
            } catch (err) {
                console.error("Invalid JSON in cookie", err);
                setCookie("websiteSetup", ""); // clear broken cookie
            }
        }

        // 🔄 Always fetch fresh data (overwrites cookie with latest)
        fetchWebsiteApi();

        dispatch(fetchAddToCart());
    }, [dispatch, fetchWebsiteApi]);


    if (loading || !websiteSetup) {
        return <Preloader />; // Wait for the data to load
    }

    
    return (
        <React.Fragment>
        <div id="wrapper">
            {/* Once loading is false, show the actual content */}
            <HeaderLayout websetup={websiteSetup} openMobileMenu={setOpenMobile} />
            <ScrollToTop />

            {/* Models */}
            <Profile
            websetup={websiteSetup}
            popupView={popupView}
            setPopupView={setPopupView}
            />
            <MobileMenu
            websetup={websiteSetup}
            isOpen={openMobile}
            isClose={setOpenMobile}
            />
            <CanvaSearch />
            <ShoppingCart />
        </div>
        {children}

        <ToastContainer
            position="bottom-left"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
        />

        <Footer
            contact={websiteSetup?.footer}
            setting={websiteSetup?.setting}
            socialLinks={websiteSetup?.social_links}
        />
        <GoTop />
        {gtagId && (
            <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`window.dataLayer = window.dataLayer || [];
                        function gtag(){window.dataLayer.push(arguments);}
                        gtag('js', new Date());
                        gtag('config', '${gtagId}');`}
            </Script>
            </>
        )}
        </React.Fragment>
    );
}
