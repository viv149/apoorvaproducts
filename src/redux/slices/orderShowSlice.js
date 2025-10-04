import axiosInstance from '@/utils/AxiosSetting';
import { API_URL } from '@/utils/Global';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


// Initial state
const initialState = {
    order: {},
    loading: false,
    error: null,
};

// Async thunk to fetch order details
export const fetchShowOrder = createAsyncThunk(
    'orderShow/fetchOrder',
    async (orderId, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`${API_URL}/user/order-show/${orderId}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);


// Create orderShowSlice
const orderShowSlice = createSlice({
    name: 'orderShow',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchShowOrder.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchShowOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.order = action.payload.order;
            })
            .addCase(fetchShowOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Failed to fetch order details';
            });
    },
});

// Export the reducer
export default orderShowSlice.reducer;