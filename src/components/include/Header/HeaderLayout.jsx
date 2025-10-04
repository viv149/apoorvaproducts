"use client"
import React, { useEffect, useState } from 'react'
import TopNavbar from './TopNavbar'
import Header from './Header'

export default function HeaderLayout({ websetup, openMobileMenu }) {
    const [ contact, setContact ] = useState(null);


    useEffect(() => {
        
        if (!contact) {
            if (websetup) {
              setContact(websetup.footer);
            }
        }
    },[websetup]);

    return (
        <React.Fragment>
            <TopNavbar contact={contact}/>
            <Header setting={websetup?.setting} categories={websetup?.productCategories} openMobileMenu={openMobileMenu}/>
        </React.Fragment>
    )
}
