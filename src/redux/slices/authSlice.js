// redux/slices/authSlice.js
import axiosInstance, { updateToken } from '@/utils/AxiosSetting';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { deleteCookie, getCookie, setCookie } from 'cookies-next';

export const verifyUser = createAsyncThunk(
  'auth/verifyUser',
  async (token, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/user-verification/${token}`);
      return response.data; // Assuming the API returns user data on success
    } catch (error) {
      const errorMessage =
        error.response?.data?.notification || 'Verification failed. Please try again.';
      return rejectWithValue({ notification: errorMessage });
    }
  }
);

export const resetPassword = createAsyncThunk(
  'auth/resetPassword',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/reset-password/${credentials.token}`);
      return response.data; // Assuming the API returns user data on success
    } catch (error) {
      const errorMessage =
        error.response?.data?.notification || 'Verification failed. Please try again.';
      return rejectWithValue({ notification: errorMessage });
    }
  }
);

export const setPassword = createAsyncThunk(
  'auth/setPassword',
  async ({ token, email, password, confirm_password }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`/store-reset-password/${token}`, {
        email,
        password,
        password_confirmation: confirm_password,
      });
      return response.data; // Assuming the API returns user data on success
    } catch (error) {
      const errorMessage =
        error.response?.data?.notification || 'Verification failed. Please try again.';
      return rejectWithValue({ notification: errorMessage });
    }
  }
);

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(`/store-login`, credentials);
    return response.data; // Adjust according to your API response
  } catch (error) {
    console.error("Error Response:", error.response);
    return rejectWithValue(error.response?.data || { notification: 'Login failed' });
  }
});



export const fetchUserData = createAsyncThunk('auth/fetchUserData', async () => {
  const response = await axiosInstance.get(`/user`);
  return response.data; // Adjust according to your API response
});


export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(`/user/logout`);

    return response.data;
  } catch (error) {
    return rejectWithValue(error.response.data);
  }
});

// Initial state based on localStorage data
const getInitialState = () => {
  // let token = localStorage.getItem('apoorvatoken');
  let token = getCookie('apoorvatoken');
  let user = null;

  if (typeof window !== 'undefined') { // Check if running in the browser
    // token = localStorage.getItem('apoorvatoken');
    token = getCookie('apoorvatoken');
    if (token !== "undefined" && token !== null) {
      updateToken(token);
      // user = localStorage.getItem('apoorvauser');
      const userCookie = getCookie('apoorvauser');
      if (userCookie != "undefined" && userCookie != null) {
        try {
          user = JSON.parse(userCookie); // Parse the user cookie
        } catch (error) {
          console.error('Failed to parse user cookie:', error);
        }
      }
    }
  }


  return {
    user: user || null,
    token: token || null,
    isVendor: true,
    isLoggedIn: Boolean(user),
    loading: false,
    error: null,
  };
};

// Auth slice
const AuthSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      deleteCookie('apoorvatoken');
      deleteCookie('apoorvauser');
      updateToken('');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;

        if (!action.payload.errors && action.payload.notification !== "Email does not exist! Please sign up.") {
          const { access_token, user } = action.payload;

          if(access_token !== "undefined" && access_token != null){
            state.isLoggedIn = true;
            state.user = user;
            state.token = access_token;
            state.isVendor = true;
  
            updateToken(access_token);
            setCookie('apoorvatoken', access_token, { maxAge: 86400 } || ''); // 24 hours, 1 day
            setCookie('apoorvauser', JSON.stringify(user) || '');
          }
          // localStorage.setItem('apoorvatoken', access_token || '');
          // localStorage.setItem('apoorvauser', JSON.stringify(user) || '');
        } else {
          // Handle unregistered email case
          state.isLoggedIn = false;
          state.user = null;
          state.token = null;
          state.isVendor = false;
          state.error = action.payload.notification || "Login failed.";
        }
      });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.notification || 'Login failed';
      deleteCookie('apoorvatoken');
      deleteCookie('apoorvauser');
      // localStorage.removeItem('apoorvatoken');
      // localStorage.removeItem('apoorvauser');
    })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoggedIn = false;
        state.user = null;
        state.token = null;
        deleteCookie('apoorvatoken');
        deleteCookie('apoorvauser');
        // localStorage.removeItem('apoorvatoken');
        // localStorage.removeItem('apoorvauser');
      })
      .addCase(resetPassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.notification;
      })
      .addCase(setPassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(setPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload;
      })
      .addCase(setPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.notification;
      })
      .addCase(verifyUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(verifyUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload;
      })
      .addCase(verifyUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.notification;
      });
  },
});

export const { login, clearAuth } = AuthSlice.actions;
export default AuthSlice.reducer;
