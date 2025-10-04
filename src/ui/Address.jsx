"use client"; // Ensure this is at the top

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AddressForm from "./AddressForm";
import { fetchAddresses } from "@/redux/slices/addresSlice";
import { showConfirm, showError } from "@/utils/sweetalertManage";
import axiosInstance from "@/utils/AxiosSetting";

export default function Address({  selectedAddress, setSelectedAddress  }) {
    const dispatch = useDispatch();
    const { addresses, loading } = useSelector((state) => state.address);
    
    const [isFormVisible, setFormVisible] = useState(false);
    const [editMode, setEditMode] = useState(false);

    useEffect(() => {
        dispatch(fetchAddresses()); // Fetch addresses on mount
    }, [dispatch]);
    
    useEffect(() => {
        if (addresses?.length === 0) {
            setFormVisible(true);
        } else {
            setFormVisible(false);
        }
    }, [addresses]);


    const handleEdit = (address) => {
        setSelectedAddress(address);
        setFormVisible(true);
        setEditMode(true);
    };

    const handleDelete = async (address) => {
        console.log("address_id", address);
        try {
            const result = await axiosInstance.delete(`user/address/${address.id}`);
            showConfirm(result.data.notification || "Removed successfully");
        } catch (error) {
            showError(error.response?.data?.notification || "Error deleting address");
        }
    };

    const handleAddNew = () => {
        setEditMode(false);
        setSelectedAddress(null);
        setFormVisible(true);
    };

    const refreshAddresses = () => {
        dispatch(fetchAddresses());
    };
    return (
        <div>
            <h5 className="fw-5 mb_20">Address details</h5>
            { loading && addresses.length === 0 ? (
                <p>Loading addresses...</p>
            ) : isFormVisible ? (
                <AddressForm
                    isFormVisible={isFormVisible}
                    setFormVisible={setFormVisible}
                    editMode={editMode}
                    selectedAddress={selectedAddress}
                    setEditMode={setEditMode}
                    refreshAddresses={refreshAddresses} 
                />
            ) : (
                <div className="list-account-address">
                    {addresses.map((data, index) => (
                        <div key={`address-${index}`} className="d-flex align-items-start position-relative">
                            <div className="list-product-btn type-address">
                                <button className="box-icon bg_white wishlist" onClick={() => handleEdit(data)}>
                                    <span className="tooltip">Edit Address</span>
                                    <span className="icon icon-edit"></span>
                                </button>
                                <button className="box-icon bg_white wishlist" onClick={() => handleDelete(data)}>
                                    <span className="tooltip">Delete Address</span>
                                    <span className="icon icon-delete"></span>
                                </button>
                            </div>
                            <input
                                type="radio"
                                name="selectedAddress"
                                id={`address-${data?.id}`}
                                className="mt-2"
                                onClick={() => setSelectedAddress(data)}
                                defaultChecked={selectedAddress?.id === data.id}
                            />
                            <label htmlFor={`address-${data?.id}`} className="account-address-item ms-3">
                                <h6 className="mb_20">{data.default_shipping === 1 ? "Default" : ""}</h6>
                                <p className="text-capitalize fw-6 fs-6 mb-2">{data.name}</p>
                                <p className="text-capitalize fw-6">{data.type}</p>
                                {data.gst_number && <p className="text-capitalize fw-6 text-danger">GST Number - {data.gst_number}</p>}
                                <p className="text-capitalize">{data.address}, {data.city?.name}</p>
                                <p>{data.postal_code} - {data.country_state?.name},</p>
                                <p className="text-capitalize">{data.country?.name}</p>
                                <p>{data.email}</p>
                                <p className="mb_10">{data.phone}</p>
                            </label>
                        </div>
                    ))}
                    <button className="btn mt-3" onClick={handleAddNew}>+ Add New Address</button>
                </div>
            )}

        </div>
    );
}
