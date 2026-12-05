"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import GbpBrandLogo from "@components/GbpBrandLogo";

// Main navigation links (6-8 links ideal for sitelinks)
const mainNavLinks = [
  { href: "/", label: "Home" },
  { href: "/homes-for-sale", label: "Homes for Sale" },
  { href: "/services", label: "Services" },
  { href: "/amenities", label: "Amenities" },
  { href: "/nearby-amenities", label: "Nearby Amenities" },
  { href: "/lifestyle", label: "Lifestyle" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Dropdown menus
const dropdownMenus = [
  {
    label: "More",
    items: [
      { href: "/community", label: "Community" },
      { href: "/community/neighborhood", label: "Explore Neighborhood" },
      { href: "/resources", label: "Resources" },
      { href: "/selling", label: "Selling" },
      { href: "/services", label: "Services" },
      { href: "/home-value", label: "Home Value" },
      { href: "/blog", label: "Blog" },
      { href: "/faq", label: "FAQ" },
    ],
  },
];

// All links for mobile menu
const allNavLinks = [
  { href: "/", label: "Home" },
  { href: "/homes-for-sale", label: "Homes for Sale" },
  { href: "/services", label: "Services" },
  { href: "/amenities", label: "Amenities" },
  { href: "/nearby-amenities", label: "Nearby Amenities" },
  { href: "/lifestyle", label: "Lifestyle" },
  { href: "/community", label: "Community" },
  { href: "/community/neighborhood", label: "Explore Neighborhood" },
  { href: "/resources", label: "Resources" },
  { href: "/selling", label: "Selling" },
  { href: "/home-value", label: "Home Value" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  // Check if a link is active
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  // Check if dropdown contains active link
  const isDropdownActive = (items: { href: string }[]) => {
    return items.some((item) => isActive(item.href));
  };

  // Handle dropdown toggle
  const toggleDropdown = (label: string) => {
    setOpenDropdown(openDropdown === label ? null : label);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isSticky
          ? "bg-[#F7F6F4] shadow-sticky py-3"
          : "bg-[#F7F6F4]/95 backdrop-blur-sm py-4"
      )}
    >
      <nav className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* GBP-aligned brand mark */}
          <GbpBrandLogo variant="nav" className="mr-2 max-w-[min(100%,16rem)] sm:max-w-none" />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm xl:text-base font-medium transition-colors relative",
                  isActive(link.href)
                    ? "text-[#1C1917]"
                    : "text-[#141210] hover:text-[#1C1917]"
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#1C1917]" />
                )}
              </Link>
            ))}

            {/* Dropdown Menus */}
            {dropdownMenus.map((menu) => {
              const isActiveMenu = isDropdownActive(menu.items);
              const isOpenMenu = openDropdown === menu.label;

              return (
                <div key={menu.label} className="relative">
                  <button
                    onClick={() => toggleDropdown(menu.label)}
                    className={cn(
                      "min-h-[44px] min-w-[44px] flex items-center gap-1 text-sm xl:text-base font-medium transition-colors relative py-2",
                      isActiveMenu
                        ? "text-[#1C1917]"
                        : "text-[#141210] hover:text-[#1C1917]"
                    )}
                  >
                    {menu.label}
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform",
                        isOpenMenu && "rotate-180"
                      )}
                    />
                    {isActiveMenu && (
                      <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#1C1917]" />
                    )}
                  </button>

                  {/* Dropdown Content */}
                  {isOpenMenu && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-[#F7F6F4] rounded-lg shadow-lg border border-[#B8A078]/20 py-2 z-50">
                      {menu.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "block px-4 py-2 text-sm transition-colors",
                            isActive(item.href)
                              ? "text-[#1C1917] bg-[#1C1917]/5 font-medium"
                              : "text-[#141210] hover:text-[#1C1917] hover:bg-[#B8A078]/10"
                          )}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop CTA & Phone + GBP profile */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-2 text-sm xl:text-base text-[#141210] hover:text-[#1C1917] transition-colors min-h-[44px]"
              aria-label={`Call ${siteConfig.phoneDisplay}`}
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">{siteConfig.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.google.profileShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] underline underline-offset-2 min-h-[44px]"
              aria-label={`Open Google Business Profile for ${siteConfig.gbpShortName}`}
            >
              <ExternalLink className="w-4 h-4" aria-hidden />
              Google Profile
            </a>
            <Button
              asChild
              variant="default"
              size="sm"
              className="bg-[#1C1917] hover:bg-[#1C1917]/90 text-white text-sm xl:text-base"
            >
              <Link href="/contact">Schedule a Tour</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-[#141210] hover:text-[#1C1917] transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Toggle menu"
            aria-expanded={isOpen ? 'true' : 'false'}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen
              ? "max-h-[min(85dvh,900px)] opacity-100"
              : "max-h-0 opacity-0"
          )}
        >
          <div className="mt-4 max-h-[min(75dvh,820px)] overflow-y-auto overscroll-contain pb-4 border-t border-[#B8A078]/20 pt-4">
            <div className="flex flex-col gap-1">
              {allNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-3 py-3 rounded-md font-medium transition-colors min-h-[44px] flex items-center",
                    isActive(link.href)
                      ? "text-[#1C1917] bg-[#1C1917]/10 font-semibold"
                      : "text-[#141210] hover:text-[#1C1917] hover:bg-[#B8A078]/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 pt-2 border-t border-[#B8A078]/20">
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-center gap-2 text-[#141210] hover:text-[#1C1917] transition-colors px-4 py-3 rounded-md min-h-[48px] touch-manipulation"
                  aria-label={`Call ${siteConfig.phoneDisplay}`}
                >
                  <Phone className="w-4 h-4" />
                  <span className="font-medium">{siteConfig.phoneDisplay}</span>
                </a>
                <a
                  href={siteConfig.google.profileShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#1C1917] font-semibold underline underline-offset-2 px-4 py-3 rounded-md min-h-[48px] touch-manipulation"
                  aria-label={`Open Google Business Profile for ${siteConfig.gbpShortName}`}
                  onClick={() => setIsOpen(false)}
                >
                  <ExternalLink className="w-4 h-4" aria-hidden />
                  Google Business Profile
                </a>
                <Button
                  asChild
                  variant="default"
                  className="w-full mt-4 bg-[#1C1917] hover:bg-[#1C1917]/90 text-white min-h-[48px] px-6"
                >
                  <Link href="/contact" onClick={() => setIsOpen(false)}>
                    Schedule a Tour
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
