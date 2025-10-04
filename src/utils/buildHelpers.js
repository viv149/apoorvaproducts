// Build helper utilities for handling API errors during static generation

export const handleApiError = (error, fallbackData = {}) => {
    console.error("API Error:", error);
    return fallbackData;
};

export const safeFetch = async (url, options = {}) => {
    try {
        const response = await fetch(url, {
            ...options,
            timeout: 10000, // 10 second timeout
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error(`Fetch error for ${url}:`, error);
        return null;
    }
};

export const withRetry = async (fn, maxRetries = 3, delay = 1000) => {
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === maxRetries - 1) throw error;
            await new Promise(resolve => setTimeout(resolve, delay * (i + 1)));
        }
    }
};

export const fallbackMetadata = {
    title: "Apoorva Products",
    description: "Quality products for your needs. Explore our range of premium products today!",
    openGraph: {
        title: "Apoorva Products",
        description: "Quality products for your needs. Explore our range of premium products today!",
        images: ["/assets/images/apoorva_logo.png"],
        type: "website",
        locale: "en_US",
        siteName: "Apoorva Products",
    },
    twitter: {
        card: "summary_large_image",
        title: "Apoorva Products",
        description: "Quality products for your needs. Explore our range of premium products today!",
        images: ["/assets/images/apoorva_logo.png"],
    },
};
