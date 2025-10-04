import React from 'react'

export default function TopNavbar({ contact }) {
    return (
        <div className="tf-top-bar bg_dark line bg-red">
            <div className="container-full px_15 lg-px_40">
                <div className="tf-top-bar_wrap grid-3 gap-30 align-items-center">
                    <div className="tf-top-bar_left">
                        <div className="d-flex gap-30 text_white fw-5 ">
                            <span><i className="fa-solid fa-mobile-screen-button"></i> {contact?.phone}</span>
                            <span><i className="fa-regular fa-envelope"></i> {contact?.email}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div> 
    )
}
