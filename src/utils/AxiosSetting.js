import axios from 'axios';
import { API_URL } from './Global';

// import { clearAuth } from '../../redux/slice/authSlice';
// import { store } from '../../redux/store/store'

let authToken = "";

export function updateToken(token) {
  authToken = token;
}

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer ' + authToken,
  },
});

axiosInstance.interceptors.request.use(function (config) {
  if (authToken) {
    config.headers['Authorization'] = `Bearer ${authToken}`
  }
  

  return config;
}, function (error) {
  // Do something with request error
  return Promise.reject(error);
});


// Intercept responses for errors, particularly 401 (unauthorized)
axiosInstance.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    if (error.response?.status === 401) {
      try {
        const { clearAuth } = await import('../redux/slices/authSlice');
        const { store } = await import('../redux/store/store');
        store?.dispatch(clearAuth());
      } catch (importError) {
        console.error('Error clearing auth:', importError);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;


