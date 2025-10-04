"use client";
import { currency } from '@/utils/Currency';
import { BASE_URL } from '@/utils/Global';
import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import InvoicePrintButton from './InvoicePrintButton';

const InvoiceElement = ({ order, websiteSetup }) => {
    const [isReady, setIsReady] = React.useState(false);
    
    const companyInfo = {
        logoUrl: `${BASE_URL}/${websiteSetup?.setting?.logo}`,
        address: websiteSetup?.footer?.address,
        city: websiteSetup?.footer?.city,
        website: "www.apoorvaproducts.com",
        email: websiteSetup?.footer?.email,
        phone: websiteSetup?.footer?.phone
    };
    
    const address = order?.order_address;
    const products = order?.order_products || [];
    
    const subtotal = products.reduce((sum, p) => sum + p.unit_price * p.qty, 0);
    const discount = order?.coupon_coast || 0;
    const shippingCost = order?.shipping_cost || 0;
    const total = subtotal - discount + shippingCost;
    
    const printRef = useRef();

    useEffect(() => {
        if (printRef?.current) {
            setIsReady(true);
        }
    }, [printRef]);
    

    return (
        <section className="invoice-section" style={{ paddingTop: 0 }}>
            <div className="cus-container2">
                <div className="top">
                    {isReady &&
                        <InvoicePrintButton printRef={printRef} order_id={order.order_id} />}
                </div>
                <div ref={printRef} className="box-invoice">
                    <div className="header">
                        <div className="wrap-top">
                            <div className="box-left">
                                <Link href="#" className="invoice">
                                    <img src={companyInfo.logoUrl} alt="logo" className="logo" width={200} height={200} />
                                </Link>
                            </div>
                            <div className="box-right">
                                <div className="d-flex justify-content-between align-items-center flex-wrap">
                                    <div className="title">Invoice #</div>
                                    <span className="code-num">{order?.order_id}</span>
                                </div>
                            </div>
                        </div>
                        <div className="wrap-date">
                            <div className="box-left">
                                <label>Invoice date:</label>
                                <span className="date">{order?.created_at ? new Date(order.created_at).toLocaleDateString() : '-'}</span>
                            </div>
                        </div>
                        <div className="wrap-info">
                            <div className="box-left">
                                <div className="title">Supplier</div>
                                <div className="sub">Apoorva Products</div>
                                <p className="desc" style={{width: "60%"}}>{companyInfo.address}</p>
                            </div>
                            <div className="box-right">
                                <div className="title">Customer</div>
                                <div className="sub">{address?.billing_name}</div>
                                <p className="desc">
                                    {address?.billing_address}, {address?.billing_city}, {address?.billing_state}
                                <br />
                                {address?.billing_country} - {address?.billing_phone}
                                </p>
                            </div>
                        </div>
                        <div className="wrap-table-invoice">
                            <table className="invoice-table">
                                <thead>
                                    <tr className="title">
                                        <th>Description</th>
                                        <th>Price</th>
                                        <th>Qty</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                {products.map(item => (
                                    <tr key={`it-${item.id}`} className="content">
                                        <td>{item.product_name}</td>
                                        <td>{currency.icon}{item.unit_price.toFixed(2)}</td>
                                        <td>{item.qty}</td>
                                        <td>{currency.icon}{(item.unit_price * item.qty).toFixed(2)}</td>
                                    </tr>
                                ))}
                                <tr className="content">
                                    <td className="total">Sub Total</td>
                                    <td></td>
                                    <td></td>
                                    <td className="total">{currency.icon}{subtotal.toFixed(2)}</td>
                                </tr>
                                <tr className="content">
                                    <td className="total">Shipping Charges</td>
                                    <td></td>
                                    <td></td>
                                    <td className="total">{currency.icon}{shippingCost.toFixed(2)}</td>
                                </tr>
                                <tr className="content text-success">
                                    <td className="total">Discount Price</td>
                                    <td></td>
                                    <td></td>
                                    <td className="total">{currency.icon}{discount.toFixed(2)}</td>
                                </tr>
                                <tr className="content">
                                    <td className="total">Total Price</td>
                                    <td></td>
                                    <td></td>
                                    <td className="total">{currency.icon}{total.toFixed(2)}</td>
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="footer">
                        <ul className="box-contact">
                            <li>{companyInfo.website}</li>
                            <li>{companyInfo.email}</li>
                            {companyInfo.phone &&
                                <li>{companyInfo.phone.split(',').map(i => <span key={i} style={{ marginRight: '5px' }}>{i}</span>)}</li>
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InvoiceElement;
