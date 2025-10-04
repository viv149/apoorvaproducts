

export const homepageSeo = async () => {
    try {
        const res = await fetch("https://admin.apoorvaproducts.com/api", {
            next: { revalidate: 60 },
        });
        
        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }
        
        const data = await res.json();
        
        if (!data?.seoSetting) {
            return {
                title: "Default Title",
                description: "Default Description",
            };
        }
        return data.seoSetting;
    } catch (error) {
        console.error("Error fetching SEO data:", error);
        return {
            title: "Default Title",
            description: "Default Description",
        };
    }
};

export const websiteSetup = async () => {
    try {
        const res = await fetch("https://admin.apoorvaproducts.com/website-setup", {
            cache: "no-store", // Ensure fresh data on each request (disable caching if needed)
        });
        
        if (!res.ok) {
            throw new Error(`HTTP Error: ${res.status}`);
        }
        
        const data = await res.json();
        
        if (!data?.setting) {
            return {
                message: "Setting not found"
            };
        }
        return data.setting.logo;
    } catch (error) {
        console.error("Error fetching website setup:", error);
        return {
            message: "Error fetching website setup"
        };
    }
};


