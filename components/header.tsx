"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { CallButton } from "./call-button";
import { servicesData } from "@/lib/services-data";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services", dropdown: true },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-secondary/15 backdrop-blur-md border-b border-secondary/10 premium-shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <Image
              src="/logo.png"
              alt="Prime Supports"
              width={45}
              height={45}
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <div className="font-serif text-xl font-semibold text-primary">
                Prime
              </div>
              <div className="text-xs text-secondary/70 -mt-1 font-light">
                Supports
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`font-body text-sm transition-colors duration-200 relative pb-1 flex items-center gap-1 ${
                      isActive(item.href)
                        ? "text-secondary font-semibold"
                        : "text-foreground/70 hover:text-primary"
                    } ${
                      isActive(item.href)
                        ? "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-secondary"
                        : ""
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4" />
                  </Link>

                  {/* Services Dropdown */}
                  <div className="absolute left-0 mt-0 w-56 bg-card rounded-xl shadow-xl border border-border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-2 z-50">
                    <Link
                      href="/services"
                      className="block px-4 py-2 text-sm font-body text-card-foreground hover:text-secondary hover:bg-secondary/10 transition-colors"
                    >
                      All Services
                    </Link>
                    <div className="border-t border-border my-2"></div>
                    <div className="max-h-60 overflow-y-auto">
                      {servicesData.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services/${service.id}`}
                          className="block px-4 py-2 text-sm font-body text-card-foreground hover:text-secondary hover:bg-secondary/10 transition-colors"
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-body text-sm transition-colors duration-200 relative pb-1 ${
                    isActive(item.href)
                      ? "text-secondary font-semibold"
                      : "text-foreground/70 hover:text-primary"
                  } ${
                    isActive(item.href)
                      ? "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-secondary"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}

            <div className="pl-4 border-l border-secondary/20 flex items-center gap-2">
              <ThemeToggle />
              <CallButton variant="header" />
            </div>
            <Link
              href="/request-care"
              className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-primary font-body text-sm transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Request Care
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            className="md:hidden p-2 text-primary hover:bg-secondary/10 rounded-lg transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav ref={mobileMenuRef} className="md:hidden pb-4 space-y-3 border-t border-secondary/10 pt-4 max-h-[calc(100vh-120px)] overflow-y-auto">
            <div className="space-y-3 px-4">
              {navItems.map((item) =>
                item.dropdown ? (
                  <div key={item.href} className="space-y-2">
                    <Link
                      href={item.href}
                      className={`block font-body py-2 transition-colors pl-2 border-l-2 ${
                        isActive(item.href)
                          ? "text-secondary font-semibold border-l-secondary"
                          : "text-foreground/70 hover:text-primary border-l-transparent"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                    <div className="pl-6 space-y-2 text-sm">
                      {/* <div className="max-h-60 overflow-y-auto"> */}
                      <div className="pl-6 space-y-2 text-sm max-h-48 overflow-y-auto">
                        {servicesData.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            className="block py-1 text-foreground/70 hover:text-secondary transition-colors"
                            onClick={() => setIsOpen(false)}
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block font-body py-2 transition-colors pl-2 border-l-2 ${
                      isActive(item.href)
                        ? "text-secondary font-semibold border-l-secondary"
                        : "text-foreground/70 hover:text-primary border-l-transparent"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              {/* Mobile Theme Toggle and Call Button */}
              <div className="flex items-center gap-3 pt-3 pb-3 border-t border-b border-secondary/10">
                <div className="flex-1">
                  <ThemeToggle />
                </div>
                <CallButton variant="header" />
              </div>
              <Link
                href="/request-care"
                className="block px-6 py-2 bg-secondary text-white rounded-lg hover:bg-primary font-body text-center transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                Request Care
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
