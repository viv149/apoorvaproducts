"use client"

import React, { useEffect, useState } from 'react'
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import { fetchUserData, setPassword } from '@/redux/slices/authSlice';
import { showConfirm, showError } from '@/utils/sweetalertManage';

export default function SetPassword() {

    const { register, handleSubmit, setValue, formState: { errors, isSubmitting }} = useForm();
    const { user } = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const router = useRouter();
    const { loading } = useSelector((state) => state.auth);
    const[submitting, setSubmitting] = useState(false);

    useEffect(() => {
        dispatch(fetchUserData());
    },[dispatch, user])


    useEffect(() => {
        setValue("email", localStorage.getItem('forgotEmail') || '');
        setValue("token", localStorage.getItem('forgotToken') || '');
    },[ setValue]);


    // Handle form submission
    const onSubmit = async (data) => {
        try {
            setSubmitting(true);
            const response = await dispatch(setPassword({
                email: data.email,
                password: data.password,
                confirm_password: data.password_confirmation,
                token: data.token
            })).unwrap();
    
            if(response) {
                showConfirm(response?.notification || 'Password reset successfully. Please check your inbox.');
                localStorage.removeItem('forgotEmail'); // Clear email from local storage
                localStorage.removeItem('forgotToken'); // Clear token from local storage
                router.push('/login');
            }
        } catch (errors) {
            showError(errors?.notification || 'Verification failed!');
        } finally {
            setSubmitting(false);
        }
    };


    return (
    <React.Fragment>
        <section className="flat-spacing-10">
                <div className="container">
                    <div className="tf-grid-layout lg-col-2 tf-login-wrap">
                        <div className="tf-login-form">
                            <div >
                                <h5 className="mb_24">Make your password</h5>
                                <p className="mb_30">Please enter verification code</p>
                                <div>
                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className="tf-field style-1 mb_15">
                                            <input 
                                                className="tf-field-input tf-input" 
                                                placeholder="" 
                                                type="email" 
                                                id="email" 
                                                {...register("email", { required: true })} 
                                                hidden
                                            />
                                            <label className="tf-field-label fw-4 text_black-2" htmlFor="otp">Email *</label>
                                            {errors.email && <p className="text-danger">{errors.email.message}</p>}
                                        </div>
                                        <div className="tf-field style-1 mb_15">
                                            <input 
                                                className="tf-field-input tf-input" 
                                                placeholder="" 
                                                type="text" 
                                                id="otp" 
                                                {...register("token", { required: true })} 
                                                hidden
                                            />
                                            <label className="tf-field-label fw-4 text_black-2" htmlFor="otp">OTP *</label>
                                            {errors.token && <p className="text-danger">{errors.token.message}</p>}
                                        </div>
                                        <div className="tf-field style-1 mb_15">
                                            <input 
                                                className="tf-field-input tf-input" 
                                                placeholder="" 
                                                type="password" 
                                                id="newpassword" 
                                                {...register("password", { required: true })} 
                                            />
                                            <label className="tf-field-label fw-4 text_black-2" htmlFor="newpassword">New Password *</label>
                                            {errors.password && <p className="text-danger">{errors.password.message}</p>}
                                        </div>
                                        <div className="tf-field style-1 mb_15">
                                            <input 
                                                className="tf-field-input tf-input" 
                                                placeholder="" 
                                                type="password" 
                                                id="confirmpassword" 
                                                {...register("password_confirmation", { required: true })} 
                                            />
                                            <label className="tf-field-label fw-4 text_black-2" htmlFor="confirmpassword">Confirm Password *</label>
                                            {errors.password_confirmation && <p className="text-danger">{errors.password_confirmation.message}</p>}
                                        </div>
                                        <div className="mb_20">
                                            <Link href="/register" className="tf-btn btn-line">Cancel</Link>
                                        </div>
                                        <div className="">
                                            <button 
                                                type="submit" 
                                                className="tf-btn w-100 radius-3 btn-fill animate-hover-btn justify-content-center" 
                                                disabled={isSubmitting || loading}
                                            >
                                                { submitting ? 'Verifying...' : 'Verify'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="tf-login-content">
                            <h5 className="mb_36">I'm new here</h5>
                            <p className="mb_20">Sign up for early Sale access plus tailored new arrivals, trends and promotions. To opt out, click unsubscribe in our emails.</p>
                            <Link href="/login" className="tf-btn btn-line">Login<i className="icon icon-arrow1-top-left"></i></Link>
                        </div>
                    </div>
                </div>
            </section>
        
    </React.Fragment>
  )
}
