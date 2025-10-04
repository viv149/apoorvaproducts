

import "./globals.css";
import '../../public/assets/fonts/font-icons.css';
import '../../public/assets/fonts/fonts.css'
import '../../public/assets/css/swiper-bundle.min.css'
import '../../public/assets/css/bootstrap.min.css';
import '../../public/assets/css/animate.css'
import '../../public/assets/css/bootstrap-grid.css'
import '../../public/assets/css/bootstrap-grid.min.css'
import '../../public/assets/css/bootstrap-reboot.css'
import '../../public/assets/css/bootstrap-reboot.min.css'
import '../../public/assets/css/bootstrap-select.css'
import '../../public/assets/css/bootstrap-select.min.css'
import '../../public/assets/css/bootstrap.css'
import '../../public/assets/css/font-awesome.css'
import '../../public/assets/css/font-awesome.min.css'
// import '../../public/assets/css/style.css'
import Script from "next/script";
import '../../public/assets/css/responsive.css'
import '../../public/assets/css/styles.css'
import ClientLayout from "./ClientLayout";
// import 'bootstrap/dist/css/bootstrap.min.css';
import ReduxProvider from "@/redux/ReduxProvider";


export const metadata = {
  title: "Apoorva Products",
  description: "Apoorva Products - Quality products for your needs. Explore our range of premium products today!",
  keywords: ["Apoorva Products", "quality products", "premium goods", "buy online", "trusted brand"],
  openGraph: {
    title: "Apoorva Products",
    description: "Explore our range of premium products at Apoorva Products.",
    type: "website",
    locale: "en_US",
    siteName: "Apoorva Products",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apoorva Products",
    description: "Explore our range of premium products at Apoorva Products.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </ReduxProvider>
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/OwlCarousel/dist/owl.carousel.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/OwlCarousel/dist/owl.carousel.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/bootstrap.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/bootstrap-select.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/lazysize.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/wow.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/multiple-modal.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/main.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/jquery.min.js" strategy="lazyOnload"></Script>
      </body>
    </html>
  );
}
