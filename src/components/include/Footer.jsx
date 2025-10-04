import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BASE_URL } from '@/utils/Global';


export default function Footer({ contact, setting, socialLinks }) {

    return (
        <footer id="footer" className="footer md-pb-70">
            <div className="footer-wrap">
                <div className="footer-body">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-3 col-md-6 col-12">
                                <div className="footer-infor">
                                    <div className="footer-logo">
                                        <Link href="/">
                                            <Image src={ BASE_URL + "/" + setting?.logo } alt="Apoorva Products Logo" width={150} height={50} />
                                        </Link>
                                    </div>
                                    <ul>
                                        <li>
                                            <p>{contact.address}</p>
                                        </li>
                                        <li>
                                            <p>Email: <Link href={`mail:${contact.email}`}>{contact.email ? contact.email: "demo@gmail.com"}</Link></p>
                                        </li>
                                        <li>
                                            <p>Phone: <Link href={`telto:${contact.phone}`}>{contact.phone ? contact.phone:9999999999}</Link> </p>
                                        </li>
                                    </ul>
                                    <Link href="/contact" className="tf-btn btn-line">Get direction<i className="icon icon-arrow1-top-left"></i></Link> 
                                    <ul className="tf-social-icon d-flex gap-10">
                                        {socialLinks.map((item, i) => {
                                            return (<li key={`links${i}`}><Link href={item.link} target={"_blank"}
                                                         className={"box-icon w_34 round social-facebook social-line"}><i
                                                className={item.icon}></i></Link></li>)
                                        })}
                                    </ul>
                                </div>
                            </div>
                            <div className="col-xl-3 col-md-6 col-12 footer-col-block">
                                <div className="footer-heading footer-heading-desktop">
                                    <h6>Help</h6>
                                </div>
                                <div className="footer-heading footer-heading-moblie">
                                    <h6>Help</h6>
                                </div>
                                <ul className="footer-menu-list tf-collapse-content">
                                    <li>
                                        <Link href="/privacy-policy" className="footer-menu_item">Privacy Policy</Link> 
                                    </li>
                                    <li> 
                                        <Link href="/return-policy" className="footer-menu_item">  Returns Policy </Link> 
                                    </li>
                                    <li> 
                                        <Link href="/shipping-policy" className="footer-menu_item">Shipping Policy</Link> 
                                    </li>
                                    <li> 
                                        <Link href="/terms-conditions" className="footer-menu_item">Terms &amp; Conditions</Link> 
                                    </li>
                                    <li> 
                                        <Link href="/faq" className="footer-menu_item">FAQ’s</Link> 
                                    </li>
                                    <li> 
                                        <Link href="/wishlist" className="footer-menu_item">My Wishlist</Link> 
                                    </li>
                                </ul>
                            </div>
                            <div className="col-xl-3 col-md-6 col-12 footer-col-block">
                                <div className="footer-heading footer-heading-desktop">
                                    <h6>About us</h6>
                                </div>
                                <div className="footer-heading footer-heading-moblie">
                                    <h6>About us</h6>
                                </div>
                                <ul className="footer-menu-list tf-collapse-content">
                                    <li>
                                        <Link href="/about" className="footer-menu_item">Our Story</Link> 
                                    </li>
                                    <li> 
                                        <Link href="/contact" className="footer-menu_item">Contact Us</Link> 
                                    </li>
                                    <li> 
                                        <Link href='/dashboard' className="footer-menu_item">Account</Link> 
                                    </li>
                                </ul>
                            </div>
                            <div className="col-xl-3 col-md-6 col-12">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3521.2146263454815!2d77.1229752348877!3d28.871045399999986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390daba2b6255555%3A0xea3993432e12c132!2sSoftech%20Solutions!5e1!3m2!1sen!2sin!4v1734089044177!5m2!1sen!2sin" width="100%" height="100%" style={{border:"0"}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                            </div>
                        </div>
                    </div>
                    <hr className='bg-dark' />
                    <div className="container text-center py-3">
                        <p className="mb-0">&copy; {new Date().getFullYear()} <a href="https://apoorvainfotech.com" className='fw-bold' target='_blank'>Apoorva Infotech Solution Pvt. Ltd.</a>  All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
