export const BASE_URL = process.env.NEXT_PUBLIC_APP_BASE_URL;
export const API_URL = process.env.NEXT_PUBLIC_APP_API_URL;
export const WEBSITE_URL = process.env.NEXT_PUBLIC_APP_WEBSITE_URL;
export const WEB_URL = process.env.NEXT_PUBLIC_APP_PRODUCTION_URL;

export const statuses = [
    { id: 0, name: 'pending' },
    { id: 1, name: 'in progress' },
    { id: 2, name: 'delivered' },
    { id: 3, name: 'complete' },
    { id: 4, name: 'cancel' },
    { id: 5, name: 'dispatch' }
];