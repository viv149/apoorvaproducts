import Invoice from '@/components/invoice'
import React from 'react'

export default async function page({params}) {
    const { order_id } = await params;
    return (
        <React.Fragment>
            <Invoice orderId={order_id}/>
        </React.Fragment>
    )
}
