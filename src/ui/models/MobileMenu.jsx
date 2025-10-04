import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { Avatar } from '@mui/material';
import { deepOrange } from '@mui/material/colors';
import { clearAuth } from '../../redux/slices/authSlice';
import { useRouter } from 'next/navigation';
import "../../css_files/profile.css";

export default function MobileMenu({ websetup, isOpen, isClose }) {

    const dispatch = useDispatch();
    const { isLoggedIn, user } = useSelector(state => state.auth);
    const [footer, setFooter] = useState(websetup ? websetup?.footer : null);
    const [categories, setCategories] = useState(websetup ? websetup?.productCategories : null);
    const router = useRouter();


    const handleLogout = () => {
        dispatch(clearAuth());
        router.push('/login');
    };

    const handleNavigation = (url) => {
        router.push(url);
        // Close offcanvas after navigation
        const offcanvas = document.querySelector(".offcanvas.show");
        if (offcanvas) {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvas);
            bsOffcanvas.hide();
        }
    };


    return (
        <div className={`offcanvas offcanvas-start canvas-mb ${isOpen === true ? "show" : ""}`} id="mobileMenu" aria-labelledby="offcanvasRightLabel">
            <span className="icon-close icon-close-popup" onClick={() => isClose(!true)} data-bs-dismiss="offcanvas" aria-label="Close"></span>
            {
                isLoggedIn ? (
                    // This is an <a> tag, not a Link, so it's fine as is.
                    <a
                        className="site-nav-icon logout"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                        onClick={(e) => { e.preventDefault(); handleLogout(); }}
                    >
                        <i className="icon icon-box-arrow-right"></i>Logout
                    </a>
                ) : null
            }

            <div className="mb-canvas-content">
                <div className="mb-body">
                    <ul className="nav-ul-mb" id="wrapper-menu-navigation">
                        <li className="nav-mb-item">
                            <Link href="/" className="mb-menu-link" onClick={(e) => e.stopPropagation()}>
                                <span>Home</span>
                            </Link>
                        </li>
                        <li className="nav-mb-item">
                            <Link href="/about" className="collapsed mb-menu-link current" onClick={(e) => e.stopPropagation()}>
                                <span>About us</span>
                            </Link>
                        </li>
                        <li className="nav-mb-item">
                            <a
                                className="collapsed mb-menu-link current"
                                data-bs-toggle="collapse"
                                href={`#dropdown-menu-two`}
                                aria-expanded="false"
                                aria-controls="dropdown-menu-two"
                            >
                                <span>Shop</span>
                                <span className="btn-open-sub"></span>
                            </a>
                            <div id="dropdown-menu-two" className="collapse">
                                <ul className="sub-nav-menu" id="sub-menu-navigation">
                                    {categories && categories.map((cat, index) => ( // Added null check for categories
                                        cat.active_sub_categories.find((sub) => sub.products_count > 0) ? (
                                            <li key={`cat-${index}`}>
                                                <a
                                                    className="sub-nav-link collapsed"
                                                    data-bs-toggle="collapse"
                                                    href={`#sub-shop-${cat.slug}`}
                                                    aria-controls={`sub-shop-${cat.slug}`}
                                                >
                                                    <span>{cat.name}</span>
                                                    <span className="btn-open-sub"></span>
                                                </a>
                                                <div id={`sub-shop-${cat.slug}`} className="collapse">
                                                    <ul className="sub-nav-menu sub-menu-level-2">
                                                        {cat.active_sub_categories.map((sub, subIndex) => (
                                                            sub.products_count > 0 ? (
                                                                <li key={`sub-${subIndex}`}>
                                                                    <button
                                                                        className="sub-nav-link btn btn-link text-dark"
                                                                        onClick={() => handleNavigation(`/products/subcategory/${sub.id}`)}
                                                                    >
                                                                        {sub.name}
                                                                    </button>
                                                                </li>
                                                            ) : null
                                                        ))}
                                                    </ul>
                                                </div>
                                            </li>
                                        ) : null
                                    ))}
                                </ul>
                            </div>
                        </li>


                        <li className="nav-mb-item">
                            <Link href="/blog" className="mb-menu-link" onClick={(e) => e.stopPropagation()}>
                                <span>Blog</span>
                            </Link>
                        </li>
                    </ul>

                    <div className="mb-other-content">
                        <div className="d-flex group-icon">
                            <Link href="/wishlist" className="site-nav-icon" onClick={(e) => e.stopPropagation()}>
                                <i className="icon icon-heart"></i>Wishlist
                            </Link>
                            <Link href="/home-search" className="site-nav-icon" onClick={(e) => e.stopPropagation()}>
                                <i className="icon icon-search"></i>Search
                            </Link>
                        </div>
                        <div className="mb-notice">
                            <Link href="/contact" className="text-need" onClick={(e) => e.stopPropagation()}>
                                Contact us
                            </Link>
                        </div>
                        <ul className="mb-info">
                            <li>{footer?.address}</li> {/* Added optional chaining */}
                            <li>Email: <b>{footer?.email ? footer.email : "demo@gmail.com"}</b></li> {/* Added optional chaining */}
                            <li>Phone: <b>{footer?.phone ? footer.phone : 9999999999}</b></li> {/* Added optional chaining */}
                        </ul>
                    </div>

                    <div className="mb-bottom">
                        <Link href={isLoggedIn ? "/dashboard" : '/login'} className="site-nav-icon" data-bs-dismiss="offcanvas" aria-label="Close">
                            {
                                isLoggedIn ? (
                                    <div className="user-block" onClick={(e) => e.stopPropagation()}>
                                        <Avatar sx={{ bgcolor: deepOrange[500] }}>
                                            {user?.name?.slice(0, 1)}
                                        </Avatar>
                                        <span className="user-name">{user?.name}</span>
                                    </div>
                                ) : (
                                    <>
                                        <i className="icon icon-account"></i>Login
                                    </>
                                )
                            }
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}