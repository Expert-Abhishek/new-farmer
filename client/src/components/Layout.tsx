import { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cart from "./Cart";
import { useLocation } from "wouter";
import { useSiteSettings } from "@/context/SiteContext";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const { settings } = useSiteSettings();

  // Check if current route is home to manage full-width layout
  const isHome = location === "/";

  const routeKey =
    location === "/"
      ? "home"
      : location === "/products"
        ? "products"
        : location === "/our-story"
          ? "about"
          : location === "/contact"
            ? "contact"
            : location === "/faqs"
              ? "faqs"
              : location === "/shipping"
                ? "shipping"
                : location === "/privacy-policy"
                  ? "privacy"
                  : location === "/checkout"
                    ? "checkout"
                    : "default";

  const pageSeo = settings.seoPages?.[routeKey] || settings.seoPages?.default;
  const title = pageSeo?.title || `${settings.siteName} | Fresh from Farm to Your Table`;
  const description = pageSeo?.description || "Fresh products from trusted farmers delivered to your door.";
  const keywords = pageSeo?.keywords || "farm products, fresh food, grocery delivery";
  const ogTitle = pageSeo?.ogTitle || title;
  const ogDescription = pageSeo?.ogDescription || description;
  const canonical = pageSeo?.canonical || `${import.meta.env.VITE_BASE_URL || "https://harvestdirect.com"}${location}`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={keywords} />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <div className="flex flex-col min-h-screen bg-background relative">
      <Navbar />
      <Cart />
      <main className="flex-grow relative z-10">{children}</main>
      <Footer />

      {/* Background decorative elements */}
      <div className="fixed top-0 right-0 w-1/3 h-screen bg-gradient-to-b from-secondary/5 to-transparent -z-10"></div>
      <div className="fixed bottom-0 left-0 w-1/4 h-screen bg-gradient-to-t from-primary/5 to-transparent -z-10"></div>
      </div>
    </>
  );
}
