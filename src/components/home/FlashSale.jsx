"use client"
import React, { useEffect } from 'react'
import Link from 'next/link';
import { BASE_URL } from '@/utils/Global';
import CountDown from '@/utils/CountDown';
import Image from 'next/image';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeData } from '@/redux/slices/homeSlice';

export default function FlashSale({sale}) {
    console.log(sale);
    const { 
        showDate, 
        showHour, 
        showMinute, 
        showSecound 
    } = CountDown(`${sale?.end_time}`);
    
    const dispatch = useDispatch();
    const { flashSale } = useSelector(state => state.home);

    useEffect(() => {
        dispatch(fetchHomeData());
    },[]);
    return (
        <section className="flat-spacing-8 pb_0">
            <div className="container">
                <div className="tf-grid-layout gap-0 md-col-2 bg-gradient-3 tf-img-with-text style-5">
                    <div className="tf-image-wrap wow fadeInUp" data-wow-delay="0s">
                        <Image 
                            className="lazyload" 
                            data-src={`${BASE_URL}/${flashSale?.homepage_image}`} 
                            src={`${BASE_URL}/${flashSale?.homepage_image}`} 
                            alt="Flash sale banner"
                            width={500}
                            height={500}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                        />
                    </div>
                    <div className="tf-content-wrap wow fadeInUp" data-wow-delay="0s">
                        <div className="sub-heading fw-7 text-white">{flashSale?.title}</div>
                        <div className="heading text-white">{flashSale?.offer}% Discount</div>
                        <p className="description text_white">{flashSale?.description}</p>
                        <div className="count-down">
                            <div className="description text-white"><strong>Hungry up ! </strong>Deals end in :</div>
                            <div className="tf-countdown-v2">
                                <div className="js-countdown" data-timer="8007500" data-labels="Days,Hours,Mins,Secs">
                                    <div className="countdown__timer">
                                        <div className="countdown__item">
                                            <span className="countdown__value countdown__value--0 js-countdown__value--0">{showDate || 0}</span>
                                            <span className='countdown-label'>Days</span>
                                        </div>
                                        <div className="countdown__item">
                                            <span className="countdown__value countdown__value--0 js-countdown__value--0">{showHour || 0}</span>
                                            <span className='countdown-label'>Hours</span>
                                        </div>
                                        <div className="countdown__item">
                                            <span className="countdown__value countdown__value--0 js-countdown__value--0">{showMinute || 0}</span>
                                            <span className='countdown-label'>Mins</span>
                                        </div>
                                        <div className="countdown__item">
                                            <span className="countdown__value countdown__value--0 js-countdown__value--0">{showSecound || 0}</span>
                                            <span className='countdown-label'>Secs</span>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>
                        <Link href="/flashsale" className="tf-btn style-2 btn-fill rounded-full animate-hover-btn">Shop Now</Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
