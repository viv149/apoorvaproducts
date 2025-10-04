"use client"
import { useAddToCart } from '@/hooks/useAddToCart';
import { useWishlist } from '@/hooks/useWishlist';
import { fetchFlashSale } from '@/redux/slices/flashSaleSlice';
import ProductCard from '@/ui/ProductCard';
import { BASE_URL } from '@/utils/Global';
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import { Container, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';



export default function FlashSale() {
    const dispatch = useDispatch();
    const { isProductInCartlist } = useAddToCart(); // No longer needs productId as a parameter
    const { isProductInWishlist } = useWishlist();
    const { websiteSetup } = useSelector((state) => state.websiteSetup);
    const { 
        flashSale,
        products
    } = useSelector(state => state.flashSale);

    useEffect(() => {
        dispatch(fetchFlashSale());
    },[]);
    return (
        <React.Fragment>
            <section className="flat-spacing-2">
                <Container>
                    <Row>
                    {   
                        products.length !== 0 ? products.map((product) => {
                            const inCart = isProductInCartlist(product.id);
                            const inWishlist = isProductInWishlist(product.id); // Check if product is in wishlist
                            return(
                            <div key={product.id} className="col-lg-3 col-md-4 col-6">
                                <ProductCard inCart={inCart} inWishlist={inWishlist} data={product}/>
                            </div>
                        )}) :
                        <div className="w-100 d-flex flex-column align-items-center">
                            <Image src={`${BASE_URL}/${websiteSetup?.image_content?.empty_cart}`} alt="Empty Cart" width={250} height={250}/>
                           <p>Oops! No flash sale items at the moment. Stay tuned — amazing deals are on the way!</p>
                        </div>
                    }
                    </Row>
                </Container>
            </section>
        </React.Fragment>
    )
}
