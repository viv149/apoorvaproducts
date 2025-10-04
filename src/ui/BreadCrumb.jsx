import React from 'react';
import Link from 'next/link';
export default function BreadCrumb({title}) {

  return (
        <div className="tf-breadcrumb">
            <div className="container">
                <div className="tf-breadcrumb-wrap d-flex justify-content-between flex-wrap align-items-center">
                    <div className="tf-breadcrumb-list">
                        <Link href="/" className="text">Home</Link>
                            <i className="icon icon-arrow-right"></i>
                        <Link href="/products" className="text">Products</Link>
                        <i className="icon icon-arrow-right"></i>
                        <span className="text">{title}</span>
                    </div>
                    
                </div>
            </div>
        </div>
  )
}
