import type { InsertSiteSetting } from "@shared/schema";

export const storeSettingsData: InsertSiteSetting[] = [
  // Store Information
  {
    key: "site_name",
    value: "HarvestDirect",
    type: "text",
    description: "Website name"
  },
  {
    key: "site_tagline", 
    value: "Fresh from Farm to Your Table",
    type: "text",
    description: "Website tagline"
  },
  {
    key: "site_logo",
    value: null,
    type: "image",
    description: "Website logo URL"
  },
  {
    key: "store_email",
    value: "contact@harvestdirect.com",
    type: "text",
    description: "Store contact email"
  },
  {
    key: "store_phone",
    value: "+1 (555) 123-4567",
    type: "text",
    description: "Store contact phone"
  },
  {
    key: "store_address",
    value: "123 Harvest Lane",
    type: "text",
    description: "Store address"
  },
  {
    key: "store_city",
    value: "Farmington",
    type: "text",
    description: "Store city"
  },
  {
    key: "store_state",
    value: "California",
    type: "text",
    description: "Store state"
  },
  {
    key: "store_zip",
    value: "90210",
    type: "text",
    description: "Store zip code"
  },
  {
    key: "store_country",
    value: "United States",
    type: "text",
    description: "Store country"
  },
  // Social Media Links
  {
    key: "social_facebook",
    value: "https://facebook.com/harvestdirect",
    type: "text",
    description: "Facebook page URL"
  },
  {
    key: "social_instagram",
    value: "https://instagram.com/harvestdirect",
    type: "text",
    description: "Instagram profile URL"
  },
  {
    key: "social_twitter",
    value: "https://twitter.com/harvestdirect",
    type: "text",
    description: "Twitter profile URL"
  },
  {
    key: "social_linkedin",
    value: "https://linkedin.com/company/harvestdirect",
    type: "text",
    description: "LinkedIn company page URL"
  },
  {
    key: "social_youtube",
    value: "https://youtube.com/@harvestdirect",
    type: "text",
    description: "YouTube channel URL"
  },
  {
    key: "social_website",
    value: "https://harvestdirect.com",
    type: "text",
    description: "Official website URL"
  },
  {
    key: "seo_pages",
    value: JSON.stringify({
      default: {
        title: "HarvestDirect | Fresh from Farm to Your Table",
        description: "Discover fresh, natural products directly from trusted farmers.",
        keywords: "fresh food, farm products, organic gifts, natural groceries",
        ogTitle: "HarvestDirect | Fresh from Farm to Your Table",
        ogDescription: "Discover fresh, natural products directly from trusted farmers.",
        canonical: "https://harvestdirect.com",
        content: "Fresh farm-to-table products and trusted farmer stories."
      },
      home: {
        title: "HarvestDirect | Fresh from Farm to Your Table",
        description: "Shop premium farm-fresh products sourced directly from local farmers.",
        keywords: "farm fresh, organic food, natural products, direct from farm",
        ogTitle: "HarvestDirect | Fresh from Farm to Your Table",
        ogDescription: "Shop premium farm-fresh products sourced directly from local farmers.",
        canonical: "https://harvestdirect.com",
        content: "Home page content for the HarvestDirect storefront."
      },
      products: {
        title: "Shop Products | HarvestDirect",
        description: "Browse our curated collection of spices, grains, tea, and farm-fresh groceries.",
        keywords: "spices, grains, tea, farm products, healthy groceries",
        ogTitle: "Shop Products | HarvestDirect",
        ogDescription: "Browse our curated collection of spices, grains, tea, and farm-fresh groceries.",
        canonical: "https://harvestdirect.com/products",
        content: "Product discovery page content for search and social sharing."
      },
      about: {
        title: "Our Story | HarvestDirect",
        description: "Learn about our mission, values, and the farmers who bring fresh food to your table.",
        keywords: "our story, farm story, sustainable farming, ethical sourcing",
        ogTitle: "Our Story | HarvestDirect",
        ogDescription: "Learn about our mission, values, and the farmers who bring fresh food to your table.",
        canonical: "https://harvestdirect.com/our-story",
        content: "About page content describing the brand mission and farmer partnerships."
      },
      contact: {
        title: "Contact Us | HarvestDirect",
        description: "Get in touch with HarvestDirect for support, wholesale enquiries, or feedback.",
        keywords: "contact us, support, wholesale, farm products",
        ogTitle: "Contact Us | HarvestDirect",
        ogDescription: "Get in touch with HarvestDirect for support, wholesale enquiries, or feedback.",
        canonical: "https://harvestdirect.com/contact",
        content: "Contact page content for customer support and business enquiries."
      },
      faqs: {
        title: "FAQs | HarvestDirect",
        description: "Find answers about orders, shipping, product details, and account support.",
        keywords: "faq, shipping, orders, support, account",
        ogTitle: "FAQs | HarvestDirect",
        ogDescription: "Find answers about orders, shipping, product details, and account support.",
        canonical: "https://harvestdirect.com/faqs",
        content: "Frequently asked questions and helpful support information."
      },
      shipping: {
        title: "Shipping & Delivery | HarvestDirect",
        description: "Learn about shipping options, delivery timelines, and return policies.",
        keywords: "shipping, delivery, returns, policy",
        ogTitle: "Shipping & Delivery | HarvestDirect",
        ogDescription: "Learn about shipping options, delivery timelines, and return policies.",
        canonical: "https://harvestdirect.com/shipping",
        content: "Shipping and delivery information for customer expectations."
      },
      privacy: {
        title: "Privacy Policy | HarvestDirect",
        description: "Read our privacy practices and how we protect your personal information.",
        keywords: "privacy policy, data privacy, consumer trust",
        ogTitle: "Privacy Policy | HarvestDirect",
        ogDescription: "Read our privacy practices and how we protect your personal information.",
        canonical: "https://harvestdirect.com/privacy-policy",
        content: "Privacy policy content for transparency and compliance."
      },
      checkout: {
        title: "Checkout | HarvestDirect",
        description: "Complete your order securely and enjoy fresh products delivered to your door.",
        keywords: "checkout, secure payment, order now",
        ogTitle: "Checkout | HarvestDirect",
        ogDescription: "Complete your order securely and enjoy fresh products delivered to your door.",
        canonical: "https://harvestdirect.com/checkout",
        content: "Checkout page content for secure purchase experience."
      }
    }),
    type: "json",
    description: "SEO metadata for website pages"
  }
];