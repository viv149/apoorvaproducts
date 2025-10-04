import React from 'react'

export default function ComingSoon({ pageName }) {
    return (
        <div className="d-flex flex-column align-items-center justify-content-center vh-100 text-center">
            <h1 className="display-6 fw-bold">{pageName} Coming Soon</h1>
            <p className="lead">We are working hard to bring this page to you. Stay tuned!</p>
        </div>
    )
}
