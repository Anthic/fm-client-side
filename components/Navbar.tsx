"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ShoppingCart, Search, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
  hasDropdown?: boolean;
  dropdownItems?: { label: string; href: string }[];
}

const navItems: NavItem[] = [
  { label: "Home", href: "/", active: true },
  {
    label: "About",
    href: "/about",
    hasDropdown: true,
    dropdownItems: [
      { label: "Galexis", href: "/about" },
      { label: "About the Channel", href: "/ginger-the-channel" },
      { label: "A Note from Ginger", href: "/channeling" },
      { label: "The Story of Galexis", href: "/galexis-story" },
      { label: "Connecting with Galexis", href: "/connecting-with-galexis" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  { label: "Free Gift", href: "/free-gift" },
  {
    label: "Shop",
    href: "/shop",
    hasDropdown: true,
    dropdownItems: [
      {
        label: "Living your Magical Life",
        href: "/shop/living-your-magical-life-videos",
      },
      {
        label: "Magical Money Manifestation",
        href: "/shop/magical-money-manifestation",
      },
      {
        label: "Ask Galexis",
        href: "/shop/ask-galexis",
      },
      {
        label: "Workshops",
        href: "/workshops",
      },
      {
        label: "Love and Healing Events",
        href: "/shop/love-and-healing-events",
      },
      {
        label: "Private Sessions",
        href: "/shop/private-sessions",
      },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
];



export default function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const isItemActive = (item: NavItem) => {
    if (item.href === "/") {
      return pathname === "/";
    }
    if (item.hasDropdown && item.dropdownItems) {
      return (
        pathname === item.href ||
        pathname.startsWith(item.href) ||
        item.dropdownItems.some(
          (sub) => pathname === sub.href || pathname.startsWith(sub.href)
        )
      );
    }
    return (
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(item.href))
    );
  };

  return (
    <header className="relative w-full z-50 bg-transparent">
      <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <div className="flex-shrink-0 flex items-center">
          <Link
            href="/"
            className="group relative inline-flex items-center transition-transform hover:scale-[1.02] focus:outline-none"
            aria-label="Galexis Home"
          >
            <div className="relative inline-block w-[130px] sm:w-[150px] md:w-[160px]">
              <Image
                src="/images/mainLogo.png"
                alt="Galexis"
                width={160}
                height={48}
                priority
                className="w-full h-auto object-contain drop-shadow-[0_2px_12px_rgba(168,85,247,0.4)]"
              />
            </div>
          </Link>
        </div>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-7 xl:space-x-9">
          {navItems.map((item) => {
            const hasSubmenu = item.hasDropdown && item.dropdownItems?.length;
            const isDropdownActive = openDropdown === item.label;
            const active = isItemActive(item);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasSubmenu && setOpenDropdown(item.label)}
                onMouseLeave={() => hasSubmenu && setOpenDropdown(null)}
              >
                {hasSubmenu ? (
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.label)}
                    aria-expanded={isDropdownActive}
                    className={`inline-flex items-center gap-1.5 text-[15px] font-normal tracking-wide transition-colors py-2 focus:outline-none cursor-pointer relative ${
                      active
                        ? "text-white font-medium after:content-[''] after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[2px] after:bg-purple-300 shadow-sm"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${
                        isDropdownActive ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`inline-block text-[15px] font-normal tracking-wide transition-colors py-2 relative ${
                      item.label === "CONTACT"
                        ? "tracking-wider text-[14.5px] font-medium"
                        : ""
                    } ${
                      active
                        ? "text-white font-medium after:content-[''] after:absolute after:bottom-1 after:left-0 after:right-0 after:h-[2px] after:bg-purple-300"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown Menu */}
                {hasSubmenu && isDropdownActive && item.dropdownItems && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="min-w-[220px] whitespace-nowrap rounded-xl bg-[#1c0d2e]/95 backdrop-blur-md border border-purple-500/30 p-2 shadow-2xl shadow-purple-950/50">
                      {item.dropdownItems.map((subItem) => {
                        const isSubActive = pathname === subItem.href;
                        return (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            className={`block px-4 py-2.5 rounded-lg text-sm transition-colors ${
                              isSubActive
                                ? "bg-purple-600/50 text-white font-medium"
                                : "text-purple-100 hover:text-white hover:bg-purple-600/30"
                            }`}
                          >
                            {subItem.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Action Icons (Cart, YouTube Circle, Search Circle) */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Cart Icon */}
          <Link
            href="/cart"
            className="relative p-1.5 text-white/90 hover:text-white hover:scale-105 transition-all focus:outline-none"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="w-[22px] h-[22px] stroke-[1.6]" />
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#DF738D] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow-md animate-in zoom-in-50 duration-200">
                {totalCount}
              </span>
            )}
          </Link>

          {/* YouTube Icon (Circle Outline with YouTube Play button) */}
          <Link
            href="https://www.youtube.com/channel/UCKzGMhKdD82H2XtMg01sgjA"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/70 hover:border-white flex items-center justify-center text-white/90 hover:text-white hover:bg-white/10 transition-all focus:outline-none"
            aria-label="YouTube Channel"
          >
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </Link>

          {/* Search Trigger (Circle Outline with Search Icon) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-white/70 hover:border-white flex items-center justify-center text-white/90 hover:text-white hover:bg-white/10 transition-all focus:outline-none cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4 stroke-[2]" />
            </button>

            {/* Quick Search Popover */}
            {searchOpen && (
              <div className="absolute right-0 top-11 w-72 sm:w-80 rounded-xl bg-[#1c0d2e]/95 backdrop-blur-md border border-purple-500/30 p-2.5 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center gap-2 px-2.5 py-1.5 bg-purple-950/60 rounded-lg border border-purple-400/20">
                  <Search className="w-4 h-4 text-purple-300" />
                  <input
                    type="text"
                    placeholder="Search Galexis..."
                    autoFocus
                    className="w-full bg-transparent text-sm text-white placeholder-purple-300/60 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-purple-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/90 hover:text-white rounded-lg focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-[#120624]/95 backdrop-blur-xl border-t border-purple-500/20 z-40 p-6 overflow-y-auto animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => {
              const hasSubmenu = item.hasDropdown && item.dropdownItems?.length;
              const isDropdownActive = openDropdown === item.label;
              const active = isItemActive(item);

              return (
                <div
                  key={item.label}
                  className="border-b border-purple-900/40 pb-3"
                >
                  {hasSubmenu ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleDropdown(item.label)}
                        className={`flex items-center justify-between w-full text-left text-lg font-medium py-1 ${
                          active ? "text-purple-300 font-semibold" : "text-white"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-purple-300 transition-transform ${
                            isDropdownActive ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {isDropdownActive && item.dropdownItems && (
                        <div className="mt-2 pl-4 flex flex-col space-y-2 border-l-2 border-purple-500/30">
                          {item.dropdownItems.map((subItem) => {
                            const isSubActive = pathname === subItem.href;
                            return (
                              <Link
                                key={subItem.label}
                                href={subItem.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`text-sm py-1.5 transition-colors ${
                                  isSubActive
                                    ? "text-white font-semibold underline underline-offset-4"
                                    : "text-purple-200 hover:text-white"
                                }`}
                              >
                                {subItem.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block text-lg font-medium py-1 ${
                        active
                          ? "text-purple-300 font-semibold underline underline-offset-8 decoration-purple-300"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}

            {/* Mobile YouTube Link */}
            <div className="pt-2">
              <a
                href="https://www.youtube.com/user/danielthehealer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-purple-200 hover:text-white text-base font-medium py-2 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <svg
                  className="w-5 h-5 fill-current text-white/90"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
                <span>YouTube Channel</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
