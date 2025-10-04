"use client"; 

export const fetchLogo = async () => {
  try {
    const res = await fetch("https://admin.apoorvaproducts.com/api/website-setup", {
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

    const data = await res.json();
    return data?.setting?.logo;
  } catch (error) {
    console.error("Error fetching website logo:", error);
    return null;
  }
};

export const getOpenGraphImage = async () => {
  const logo = await fetchLogo();
  return {
    images: [`https://admin.apoorvaproducts.com/${logo || "default-logo.png"}`], // Provide a default logo if null
  };
};
