import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Save, RefreshCw, Globe } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import MainLoader from "@/utils/MainLoader";

interface SiteSetting {
  id: number;
  key: string;
  value: string | null;
  type: string;
  description: string | null;
  updatedAt: string;
}

interface SeoPageConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  canonical: string;
  content: string;
}

const defaultSeoPages: Record<string, SeoPageConfig> = {
  default: {
    title: "HarvestDirect | Fresh from Farm to Your Table",
    description: "Discover fresh, natural products directly from trusted farmers.",
    keywords: "fresh food, farm products, organic gifts, natural groceries",
    ogTitle: "HarvestDirect | Fresh from Farm to Your Table",
    ogDescription: "Discover fresh, natural products directly from trusted farmers.",
    canonical: "https://harvestdirect.com",
    content: "Fresh farm-to-table products and trusted farmer stories.",
  },
  home: {
    title: "HarvestDirect | Fresh from Farm to Your Table",
    description: "Shop premium farm-fresh products sourced directly from local farmers.",
    keywords: "farm fresh, organic food, natural products, direct from farm",
    ogTitle: "HarvestDirect | Fresh from Farm to Your Table",
    ogDescription: "Shop premium farm-fresh products sourced directly from local farmers.",
    canonical: "https://harvestdirect.com",
    content: "Home page content for the HarvestDirect storefront.",
  },
  products: {
    title: "Shop Products | HarvestDirect",
    description: "Browse our curated collection of spices, grains, tea, and farm-fresh groceries.",
    keywords: "spices, grains, tea, farm products, healthy groceries",
    ogTitle: "Shop Products | HarvestDirect",
    ogDescription: "Browse our curated collection of spices, grains, tea, and farm-fresh groceries.",
    canonical: "https://harvestdirect.com/products",
    content: "Product discovery page content for search and social sharing.",
  },
  about: {
    title: "Our Story | HarvestDirect",
    description: "Learn about our mission, values, and the farmers who bring fresh food to your table.",
    keywords: "our story, farm story, sustainable farming, ethical sourcing",
    ogTitle: "Our Story | HarvestDirect",
    ogDescription: "Learn about our mission, values, and the farmers who bring fresh food to your table.",
    canonical: "https://harvestdirect.com/our-story",
    content: "About page content describing the brand mission and farmer partnerships.",
  },
  contact: {
    title: "Contact Us | HarvestDirect",
    description: "Get in touch with HarvestDirect for support, wholesale enquiries, or feedback.",
    keywords: "contact us, support, wholesale, farm products",
    ogTitle: "Contact Us | HarvestDirect",
    ogDescription: "Get in touch with HarvestDirect for support, wholesale enquiries, or feedback.",
    canonical: "https://harvestdirect.com/contact",
    content: "Contact page content for customer support and business enquiries.",
  },
  faqs: {
    title: "FAQs | HarvestDirect",
    description: "Find answers about orders, shipping, product details, and account support.",
    keywords: "faq, shipping, orders, support, account",
    ogTitle: "FAQs | HarvestDirect",
    ogDescription: "Find answers about orders, shipping, product details, and account support.",
    canonical: "https://harvestdirect.com/faqs",
    content: "Frequently asked questions and helpful support information.",
  },
  shipping: {
    title: "Shipping & Delivery | HarvestDirect",
    description: "Learn about shipping options, delivery timelines, and return policies.",
    keywords: "shipping, delivery, returns, policy",
    ogTitle: "Shipping & Delivery | HarvestDirect",
    ogDescription: "Learn about shipping options, delivery timelines, and return policies.",
    canonical: "https://harvestdirect.com/shipping",
    content: "Shipping and delivery information for customer expectations.",
  },
  privacy: {
    title: "Privacy Policy | HarvestDirect",
    description: "Read our privacy practices and how we protect your personal information.",
    keywords: "privacy policy, data privacy, consumer trust",
    ogTitle: "Privacy Policy | HarvestDirect",
    ogDescription: "Read our privacy practices and how we protect your personal information.",
    canonical: "https://harvestdirect.com/privacy-policy",
    content: "Privacy policy content for transparency and compliance.",
  },
  checkout: {
    title: "Checkout | HarvestDirect",
    description: "Complete your order securely and enjoy fresh products delivered to your door.",
    keywords: "checkout, secure payment, order now",
    ogTitle: "Checkout | HarvestDirect",
    ogDescription: "Complete your order securely and enjoy fresh products delivered to your door.",
    canonical: "https://harvestdirect.com/checkout",
    content: "Checkout page content for secure purchase experience.",
  },
};

const pageOptions = [
  { value: "default", label: "Default / Global" },
  { value: "home", label: "Home" },
  { value: "products", label: "Products" },
  { value: "about", label: "About / Story" },
  { value: "contact", label: "Contact" },
  { value: "faqs", label: "FAQs" },
  { value: "shipping", label: "Shipping" },
  { value: "privacy", label: "Privacy Policy" },
  { value: "checkout", label: "Checkout" },
];

export default function AdminSeoPage() {
  const { toast } = useToast();
  const [selectedPage, setSelectedPage] = useState("home");
  const [seoPages, setSeoPages] = useState<Record<string, SeoPageConfig>>(defaultSeoPages);

  const { data: settings = [], isLoading } = useQuery({
    queryKey: ["/api/admin/site-settings"],
    queryFn: () => apiRequest("/api/admin/site-settings"),
    refetchOnMount: "always",
    staleTime: 0,
  });

  const settingsMap = useMemo(() => {
    return settings.reduce((acc: Record<string, string>, setting: SiteSetting) => {
      acc[setting.key] = setting.value || "";
      return acc;
    }, {});
  }, [settings]);

  useEffect(() => {
    try {
      const rawSeoPages = settingsMap.seo_pages;
      if (!rawSeoPages) {
        setSeoPages(defaultSeoPages);
        return;
      }

      const parsed = JSON.parse(rawSeoPages);
      if (parsed && typeof parsed === "object") {
        setSeoPages({ ...defaultSeoPages, ...parsed });
      } else {
        setSeoPages(defaultSeoPages);
      }
    } catch {
      setSeoPages(defaultSeoPages);
    }
  }, [settingsMap]);

  const updateSettingMutation = useMutation({
    mutationFn: (updates: Array<{ key: string; value: string; type: string; description?: string }>) =>
      apiRequest("/api/admin/site-settings", {
        method: "POST",
        body: JSON.stringify(updates),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/site-settings"] });
      queryClient.invalidateQueries({ queryKey: ["/api/site-settings"] });
    },
  });

  const currentPageConfig = seoPages[selectedPage] || seoPages.default || defaultSeoPages.default;

  const handleFieldChange = (field: keyof SeoPageConfig, value: string) => {
    setSeoPages((prev) => ({
      ...prev,
      [selectedPage]: {
        ...(prev[selectedPage] || prev.default || defaultSeoPages.default),
        [field]: value,
      },
    }));
  };

  const handleSave = async () => {
    try {
      await updateSettingMutation.mutateAsync([
        {
          key: "seo_pages",
          value: JSON.stringify(seoPages),
          type: "json",
          description: "SEO metadata for website pages",
        },
      ]);

      toast({
        title: "SEO settings saved",
        description: "Your page title, description, and SEO metadata are now updated.",
      });
    } catch (error) {
      toast({
        title: "Save failed",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    }
  };

  const handleReset = () => {
    setSeoPages(defaultSeoPages);
    toast({ title: "Defaults restored", description: "The SEO defaults have been restored for editing." });
  };

  if (isLoading) {
    return <MainLoader />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">SEO Page Manager</h1>
          <p className="text-sm text-muted-foreground">
            Edit each page’s title, description, keywords, canonical URL, and social SEO content.
          </p>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={handleReset}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Reset Defaults
          </Button>
          <Button type="button" onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save SEO Settings
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" />
            Manage SEO Metadata
          </CardTitle>
          <CardDescription>
            Choose a page below and update its SEO information. These values power the public browser title and social previews.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-[220px_1fr]">
            <div className="space-y-2">
              <Label htmlFor="page-select">Page</Label>
              <select
                id="page-select"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={selectedPage}
                onChange={(event) => setSelectedPage(event.target.value)}
              >
                {pageOptions.map((page) => (
                  <option key={page.value} value={page.value}>
                    {page.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">Current selection</p>
              <p>{pageOptions.find((page) => page.value === selectedPage)?.label}</p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="seo-title">Page Title</Label>
              <Input
                id="seo-title"
                value={currentPageConfig.title}
                onChange={(event) => handleFieldChange("title", event.target.value)}
                placeholder="Title shown in the browser tab"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seo-canonical">Canonical URL</Label>
              <Input
                id="seo-canonical"
                value={currentPageConfig.canonical}
                onChange={(event) => handleFieldChange("canonical", event.target.value)}
                placeholder="https://example.com/your-page"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="seo-description">Meta Description</Label>
            <Textarea
              id="seo-description"
              value={currentPageConfig.description}
              onChange={(event) => handleFieldChange("description", event.target.value)}
              placeholder="Short description used by search engines"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="seo-keywords">Keywords</Label>
              <Input
                id="seo-keywords"
                value={currentPageConfig.keywords}
                onChange={(event) => handleFieldChange("keywords", event.target.value)}
                placeholder="keyword one, keyword two"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seo-og-title">Open Graph Title</Label>
              <Input
                id="seo-og-title"
                value={currentPageConfig.ogTitle}
                onChange={(event) => handleFieldChange("ogTitle", event.target.value)}
                placeholder="Social share title"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="seo-og-description">Open Graph Description</Label>
            <Textarea
              id="seo-og-description"
              value={currentPageConfig.ogDescription}
              onChange={(event) => handleFieldChange("ogDescription", event.target.value)}
              placeholder="Social share description"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="seo-content">Page Content / Extra SEO Text</Label>
            <Textarea
              id="seo-content"
              value={currentPageConfig.content}
              onChange={(event) => handleFieldChange("content", event.target.value)}
              placeholder="Extra page content or assistant SEO context"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
