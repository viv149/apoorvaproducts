"use client"
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';
import { clearAuth } from '@/redux/slices/authSlice';
import axiosInstance from '@/utils/AxiosSetting';



export default function PasswordChange() {

    const router = useRouter();
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm();
    
    const[submitting, setSubmitting] = useState(false);
    
    // Show success message
    const showConfirm = (message) => {
        Swal.fire({
            title: 'Success',
            icon: 'success',
            text: message,
            confirmButtonText: 'OK',
        }).then(() => {
            router.push('/login'); // Go back
        });
    };

    // Show error message
    const showError = (message) => {
        Swal.fire({
            title: 'Error',
            icon: 'error',
            text: message,
            confirmButtonText: 'OK',
        });
    };

    // Handle form submission
    const onSubmit = async (data) => {
        setSubmitting(true); // Disable button during submission
        try {
            const response = await axiosInstance.post(`/user/update-password`, data);
            dispatch(clearAuth());
            showConfirm(response.data.notification); // Show success message
        } catch (error) {
            if (error.response && error.response.data) {
                // Check for the notification key in the error response
                const notification = error.response.data.notification || error.response.data.message;
                console.error('Error updating password:', error);
                showError(notification); // Show error message
            } else{
                console.error("ELese Error", error);
            }
        } finally {
            setSubmitting(false); // Re-enable button
        }
    };


    return (
        <React.Fragment>
            <div className="my-account-content account-edit">
                <div className="">
                    <form onSubmit={handleSubmit(onSubmit)} className="">
                        <h6 className="mb_20">Change Password</h6>
                        <div className="tf-field style-1 mb_30">
                            <input className="tf-field-input tf-input" placeholder=" " type="password" id="property4" {...register('current_password', { required: "Current Password is required" })}/>
                            <label className="tf-field-label fw-4 text_black-2" htmlFor="property4">Current password</label>
                            {errors.current_password && <p className="text-danger mb-3">{errors.current_password.message}</p>}
                        </div>
                        <div className="tf-field style-1 mb_30">
                            <input className="tf-field-input tf-input" placeholder=" " type="password" id="property5" {...register('password', { required: "Password is required" })}/>
                            <label className="tf-field-label fw-4 text_black-2" htmlFor="property5">New password</label>
                            {errors.password && <p className="text-danger mb-3">{errors.password.message}</p>}
                        </div>
                        <div className="tf-field style-1 mb_30">
                            <input className="tf-field-input tf-input" placeholder=" " type="password" id="property6" {...register('password_confirmation', { required: "Confirmed Password is required" })}/>
                            <label className="tf-field-label fw-4 text_black-2" htmlFor="property6">Confirm password</label>
                            {errors.password_confirmation && <p className="text-danger mb-3">{errors.password_confirmation.message}</p>}
                        </div>
                        <div className="mb_20">
                            <button type="submit" className="tf-btn w-100 radius-3 btn-fill animate-hover-btn justify-content-center">
                                { submitting ? 'Saving...' : "Save Changes" }
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </React.Fragment>
    )
}
