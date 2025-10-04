"use client"

import { fetchAddresses } from '@/redux/slices/addresSlice';
import { fetchCityByState, fetchCountryData, fetchStateByCountry } from '@/redux/slices/Location';
import axiosInstance from '@/utils/AxiosSetting';
import { showConfirm, showError } from '@/utils/sweetalertManage';
import React, { useEffect, useState, useCallback } from 'react'
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';

export default function AddressForm({ 
    setFormVisible, 
    editMode, 
    selectedAddress, 
    setEditMode,
    refreshAddresses,
}) {

    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm({
        defaultValues: {
            name: user?.name || "",
            email: user?.email || "",
            phone: user?.phone || "",
        }
    });
    const { country, state, city } = useSelector(state => state.location);
    // State to control form visibility
    const [ loading, setLoading ] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(null);
    const [ selectedState, setSelectedState] = useState(null);
    const [ isGstn, setIsGstn] = useState(false);
    const watchCountry = watch("country");
    const watchState = watch("state");

    useEffect(() => {
        // Fetch country data
        dispatch(fetchCountryData());
    
        // Populate form if editing an address
        if (editMode && selectedAddress) {
            setValue("name", selectedAddress.name);
            setValue("email", selectedAddress.email);
            setValue("phone", selectedAddress.phone);
            setValue("address", selectedAddress.address);
            setValue("gst_number", selectedAddress.gst_number);
            setValue("country", selectedAddress.country_id);
            setValue("state", selectedAddress.state_id);
            setValue("city", selectedAddress.city_id);
            setValue("postal_code", selectedAddress.postal_code);
            setValue("type", selectedAddress.type);
            setValue("default_address", selectedAddress.default_address);
            setSelectedCountry(selectedAddress.country?.id);
            setSelectedState(selectedAddress.state?.id);

    
            // Fetch states and cities based on the selected country and state
            if (selectedAddress.country_id) {
                dispatch(fetchStateByCountry(selectedAddress.country_id));
            }
            if (selectedAddress.state_id) {
                dispatch(fetchCityByState(selectedAddress.state_id));
            }
        } else {
            reset();
            setSelectedCountry(null);
            setSelectedState(null);
        }
    }, [editMode, selectedAddress, dispatch]);
    

    const handleCountryChange = useCallback((e) => {
        const countryId = e.target.value;
        setSelectedCountry(countryId);
        setValue("country", countryId);
        setValue("state", "");
        setValue("city", "");
        dispatch(fetchStateByCountry(countryId));
    }, [setValue, dispatch]);
    
    const handleStateChange = useCallback((e) => {
        const stateId = e.target.value;
        setSelectedState(stateId);
        setValue("state", stateId);
        setValue("city", "");
        dispatch(fetchCityByState(stateId));
    }, [setValue, dispatch]);


    const onSubmit = async (data) => {
        setLoading(true);
        console.log("data", data);
        await dispatch(fetchAddresses());
        try {
            let result;
            if (editMode && selectedAddress) {
                setIsGstn(true);
                result = await axiosInstance.put(`user/address/${selectedAddress.id}`, data);
                showConfirm(result.data.notification || "Address updated successfully");
                // Refresh the address list
                setEditMode(false);
                dispatch(fetchAddresses());
            } else {
                result = await axiosInstance.post('user/address', data);
                showConfirm(result.data.notification || "Address added successfully");
                // Refresh the address list
                dispatch(fetchAddresses());
            }

            reset();
            setFormVisible(false);
            setEditMode(false);
            setLoading(false);
            // Refresh the addresses list
            refreshAddresses();

        } catch (err) {
            showError(err.response?.data?.message || err.response?.data?.notification || "Something went wrong");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="show-form-address wd-form-address" id="formnewAddress"  style={{display: 'block' }}>
            <div className="title">{ editMode ? "Edit Address" : "Add a new address" }</div>
                <div className="box-field">
                    <div className="tf-field style-1">
                        <input 
                            className="tf-field-input tf-input" 
                            placeholder=" " 
                            type="text" 
                            {...register("name", { required: "Name is required" })} 
                        />
                        <label className="tf-field-label fw-4 text_black-2" htmlFor="name">Name</label>
                        {errors.name && <span className="text-danger">{errors.name.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <div className="tf-field style-1">
                        <input 
                            className="tf-field-input tf-input" 
                            placeholder=" " 
                            type="email" 
                            id="email" 
                            {...register("email", { required: "Email is required" })}
                        />
                        <label className="tf-field-label fw-4 text_black-2" htmlFor="email">Email</label>
                        {errors.email && <span className="text-danger">{errors.email.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <div className="tf-field style-1">
                        <input 
                            className="tf-field-input tf-input" 
                            placeholder=" " 
                            type="text" 
                            id="phone" 
                            {...register("phone", { required: "Phone is required"})}
                        />
                        <label className="tf-field-label fw-4 text_black-2" htmlFor="phone">phone</label>
                        {errors.phone && <span className="text-danger">{errors.phone.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <div className="tf-field style-1">
                        <input 
                            className="tf-field-input tf-input" 
                            placeholder=" " 
                            type="text" 
                            id="address" 
                            {...register("address", { required: "Address is required" })}/>
                        <label className="tf-field-label fw-4 text_black-2" htmlFor="address">Address</label>
                        {errors.address && <span className="text-danger">{errors.address.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <div className="box-field text-start">
                        <div className="box-checkbox fieldset-radio d-flex align-items-center gap-8">
                            <input 
                                type="checkbox" 
                                id="isGst" 
                                className="tf-check" 
                                checked={isGstn}
                                onChange={() => setIsGstn(!isGstn)} />
                            <label htmlFor="isGst" className="text_black-2 fw-4">If you are corporate customer, provide GST number.</label>
                        </div>
                    </div>
                    <div className={`tf-field style-1 ${isGstn ? "d-block" : "d-none"}`} >
                        <input 
                            className='tf-field-input tf-input'
                            placeholder=""
                            type="text" 
                            id="gstn"
                            {...register("gst_number")}/>
                        <label className="tf-field-label fw-4 text_black-2" htmlFor="gstn">GSTN Number</label>
                    </div>
                </div>
                <div className="box-field">
                    <label htmlFor="country" className="mb_10 fw-4 text-start d-block text_black-2 ">Country/Region</label>
                    <div className="select-custom">
                        <select 
                            className="tf-select w-100" 
                            id="country"
                            {...register("country", { required: "Country is required" })}
                            onChange={handleCountryChange}
                            value={watchCountry || ""}
                        >
                            <option value="">---</option>
                            {country?.country?.map((data, index) => (
                                <option key={`country-${index}`} value={data.id}>{data.name}</option>
                            ))}
                        </select>

                        {errors.country && <span className="text-danger">{errors.country.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <label htmlFor="state" className="mb_10 fw-4 text-start d-block text_black-2 ">State</label>
                    <div className="select-custom">
                        <select 
                            className="tf-select w-100"
                            id="state"
                            {...register("state", { required: "State is required" })}
                            onChange={handleStateChange}
                            value={watchState || ""}
                            disabled={!selectedCountry}
                        >
                            <option value="">---</option>
                            {state?.states?.map((data, index) => (
                                <option key={`state-${index}`} value={data.id}>{data.name}</option>
                            ))}
                        </select>
                        {errors.state && <span className="text-danger">{errors.state.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <label htmlFor="city" className="mb_10 fw-4 text-start d-block text_black-2 ">City</label>
                    <div className="select-custom">
                        <select 
                            className="tf-select w-100"
                            id="city"
                            {...register("city", { required: "City is required" })}
                            value={watch("city") || ""}
                            >
                            <option value="">---</option>
                            {city?.cities?.map((data, index) => (
                                <option key={`city-${index}`} value={data.id}>{data.name}</option>
                            ))}
                        </select>

                        {errors.city && <span className="text-danger">{errors.city.message}</span>}
                    </div>
                </div>
                <div className="box-field">
                    <div className="tf-field style-1">
                        <input 
                            className="tf-field-input tf-input" 
                            placeholder=" " 
                            type="text" 
                            id="AddressZipNew" 
                            {...register("postal_code")} 
                        />
                        <label className="tf-field-label fw-4 text_black-2" htmlFor="AddressZipNew">Postal/ZIP code</label>
                    </div>
                </div>
                <div className="box-field">
                    <label htmlFor="type" className="mb_10 fw-4 text-start d-block text_black-2 ">Type</label>
                    <div className="select-custom">
                        <select 
                            className="tf-select w-100" 
                            id="type" 
                            {...register("type", { required: "Type is required" })} 
                            data-default=""
                        >
                            <option value="---" data-provinces="[]">---</option>
                            <option value='home'>Home</option>
                            <option value='office'>Office</option>
                        </select>
                        {errors.type && <span className="text-danger">{errors.type.message}</span>}
                    </div>
                </div>
                <div className="box-field text-start">
                    <div className="box-checkbox fieldset-radio d-flex align-items-center gap-8">
                        <input type="checkbox"  id="check-new-address" className="tf-check" {...register("default_address")}/>
                        <label htmlFor="check-new-address" className="text_black-2 fw-4">Set as default address.</label>
                    </div>
                </div>
                <div className="d-flex align-items-center justify-content-center gap-20">
                    <button type="submit" className="tf-btn btn-fill animate-hover-btn">
                        { editMode ? (loading ? "Updating address..." : "Update address") : (loading ? "Adding address..." : "Add address") }
                    </button>
                    <span className="tf-btn btn-fill animate-hover-btn btn-hide-address" onClick={() => {setFormVisible(false); setEditMode(false)}}>Cancel</span>
                </div>
        </form>
    )
}
