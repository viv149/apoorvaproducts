"use client"
import React from 'react'
import dynamic from 'next/dynamic';

const PasswordChange = dynamic(() => import('@/components/PasswordChange'), {
    ssr: false, 
});



export default function Page() {
    return (
        <React.Fragment>
            <PasswordChange/>
        </React.Fragment>
    )
}
