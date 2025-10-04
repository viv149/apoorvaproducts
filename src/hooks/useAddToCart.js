"use client";

import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { showConfirm, showError } from '@/utils/sweetalertManage';
import { 
    addCart, 
    cartItemDecrement, 
    cartItemIncrement, 
    fetchAddToCart, 
    removeFromCart 
} from '@/redux/slices/addToCartSlice';

export const useAddToCart = () => {
    const dispatch = useDispatch();
    const { addToCart } = useSelector(state => state.addToCart);
    const { isLoggedIn } = useSelector(state => state.auth);
    const router = useRouter();

    // Initialize cart items when logged in
    const fetchCart = useCallback(() => {
        if (isLoggedIn) {
            dispatch(fetchAddToCart());
        } else {
            router.push("/login");
        }
    }, [isLoggedIn, dispatch, router]);

    const isProductInCartlist = useCallback((productId) => {
        const findCartId = addToCart?.find(item => item?.product.id === productId);
        return findCartId ? findCartId.id : null; // Safe handling
    }, [addToCart]);

    const handleAddToCart = useCallback(async (productId) => {
        try {
            const cartId = isProductInCartlist(productId);
            if (cartId) {
                showError("Product already in the cart");
                return;
            }
            await dispatch(addCart({ product_id: productId, quantity: 1 })).unwrap();
            showConfirm("Item added successfully");
        } catch (error) {
            showError(error.message || "Failed to add to cart");
        }
    }, [dispatch, isProductInCartlist]);

    const handleRemoveCart = useCallback(async (cartId) => {
        try {
            await dispatch(removeFromCart(cartId)).unwrap();
            toast.success("Removed Successfully!");
        } catch (error) {
            toast.error(error.message || "Failed to remove!");
        }
    }, [dispatch]);

    const handleCartListToggle = useCallback(async (productId) => {
        if(isLoggedIn){
            const cartId = isProductInCartlist(productId);
            if (cartId) {
                handleRemoveCart(cartId);
            } else {
                handleAddToCart(productId);
            }
        }else{
            router.push('/login');
        }
    }, [isLoggedIn, isProductInCartlist, handleRemoveCart, handleAddToCart, router]);

    // Increment cart quantity by cart ID
    const incrementQty = useCallback(async (cartId) => {
        try {
            const response = await dispatch(cartItemIncrement(cartId)).unwrap();
            toast.success(response.message);
            fetchCart();
        } catch (error) {
            toast.error(error.message || "Failed to increment!");
        }
    }, [dispatch, fetchCart]);

    // Decrement cart quantity by cart ID
    const decrementQty = useCallback(async (cartId) => {
        try {
            const response = await dispatch(cartItemDecrement(cartId)).unwrap();
            toast.success(response.message);
            fetchCart();
        } catch (error) {
            toast.error("You cannot decrement the quantity below 1!");   
        }
    }, [dispatch, fetchCart]);

    return {
        isProductInCartlist,
        handleCartListToggle,
        incrementQty,
        decrementQty,
        handleRemoveCart,
        fetchCart
    };
};
