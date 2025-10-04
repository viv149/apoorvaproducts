import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { addToWishlist, fetchWishlist, removeFromWishlist } from '@/redux/slices/wishlistSlice';
import { showConfirm, showError } from '@/utils/sweetalertManage';

export const useWishlist = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { wishlist, loading } = useSelector(state => state.wishlist);
    const { isLoggedIn } = useSelector(state => state.auth);

    // Fetch wishlist items when the user is logged in
    const fetchWishlistItems = useCallback(() => {
        if (isLoggedIn) {
            dispatch(fetchWishlist());
        } else {
            // router.push("/login");
        }
    }, [isLoggedIn, dispatch]);

    // Check if a product is already in the wishlist
    const isProductInWishlist = useCallback((productId) => {
        const wishlistItem = wishlist?.find(item => item.product_id === productId);
        return wishlistItem ? wishlistItem.id : null;
    }, [wishlist]);

    // Add product to wishlist
    const handleAddToWishlist = useCallback(async (productId) => {
        try {
            if (!isLoggedIn) {
                router.push('/login');
                return;
            }

            const existingWishlistItem = isProductInWishlist(productId);
            if (existingWishlistItem) {
                showError("Product already in wishlist");
                return;
            }

            await dispatch(addToWishlist(productId)).unwrap();
            showConfirm("Added to wishlist successfully");
            dispatch(fetchWishlist()); // Refresh wishlist
        } catch (error) {
            showError(error.message || "Failed to add to wishlist");
        }
    }, [isLoggedIn, router, isProductInWishlist, dispatch]);

    // Remove product from wishlist
    const handleRemoveFromWishlist = useCallback(async (productId) => {
        try {
            if (!isLoggedIn) {
                router.push('/login');
                return;
            }

            const wishlistItemId = isProductInWishlist(productId);
            if (!wishlistItemId) {
                showError("Product not found in wishlist");
                return;
            }

            await dispatch(removeFromWishlist(wishlistItemId)).unwrap();
            toast.success("Removed from wishlist successfully");
            dispatch(fetchWishlist()); // Refresh wishlist
        } catch (error) {
            toast.error(error.message || "Failed to remove from wishlist");
        }
    }, [isLoggedIn, router, isProductInWishlist, dispatch]);

    // Toggle product between wishlist and non-wishlist state
    const handleWishlistToggle = useCallback((productId) => {
        const existingWishlistItem = isProductInWishlist(productId);
        if (existingWishlistItem) {
            handleRemoveFromWishlist(productId);
        } else {
            handleAddToWishlist(productId);
        }
    }, [isProductInWishlist, handleRemoveFromWishlist, handleAddToWishlist]);

    // Fetch wishlist items on mount if logged in
    useEffect(() => {
        fetchWishlistItems();
    }, [fetchWishlistItems]);

    return {
        wishlist,
        loading,
        isProductInWishlist,
        handleWishlistToggle,
        handleAddToWishlist,
        handleRemoveFromWishlist,
        fetchWishlistItems,
    };
};
