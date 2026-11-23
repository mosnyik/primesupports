"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };
  return (
    <footer className="bg-primary/5 border-t border-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Prime Supports"
                width={40}
                height={40}
                className="h-10 w-auto"
              />
              <div>
                <div className="font-serif text-lg font-semibold text-primary">
                  Prime Supports & Care
                </div>
                <p className="text-xs text-secondary/70 font-light">
                  Where Support Meets Compassion
                </p>
              </div>
            </div>
            <p className="text-sm text-foreground/60 font-body leading-relaxed">
              Supporting individuals with developmental disabilities through
              joyful, empowering, and meaningful services in New Jersey.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-primary mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm font-body">
              <li>
                <Link
                  href="/"
                  className={`transition-colors ${isActive("/") ? "text-secondary font-semibold" : "text-foreground/70 hover:text-secondary"}`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className={`transition-colors ${isActive("/about") ? "text-secondary font-semibold" : "text-foreground/70 hover:text-secondary"}`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className={`transition-colors ${isActive("/services") ? "text-secondary font-semibold" : "text-foreground/70 hover:text-secondary"}`}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/request-care"
                  className={`transition-colors ${isActive("/request-care") ? "text-secondary font-semibold" : "text-foreground/70 hover:text-secondary"}`}
                >
                  Request Care
                </Link>
              </li>
              <li>
                <Link
                  href="/referral"
                  className={`transition-colors ${isActive("/referral") ? "text-secondary font-semibold" : "text-foreground/70 hover:text-secondary"}`}
                >
                  Refer a Client
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`transition-colors ${isActive("/contact") ? "text-secondary font-semibold" : "text-foreground/70 hover:text-secondary"}`}
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-primary mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm font-body">
              {/* <li className="text-foreground/70">
                <a href="tel:917-455-5732" className="hover:text-secondary transition-colors font-semibold">
                  917-455-5732
                </a>
              </li> */}
              <li className="text-foreground/70">
                <a
                  href="tel:516-707-0503"
                  className="hover:text-secondary transition-colors font-semibold"
                >
                  516-707-0503
                </a>
              </li>
              <li className="text-foreground/70 text-xs">Watchung, NJ</li>
            </ul>
          </div>
        </div>

        <div className="ornate-divider mb-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-xs font-body text-foreground/60">
          <div className="flex flex-col items-center md:items-start gap-1">
            <p>
              &copy; {new Date().getFullYear()} Prime Supports. All rights
              reserved.
            </p>
            <p>
              Developed by{" "}
              <span className="text-secondary font-semibold">Zorex Tech</span>{" "}
              &middot; WhatsApp:{" "}
              <a
                href="https://wa.me/2349076407315"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
              >
                +234 907 640 7315
              </a>{" "}
              &middot;{" "}
              <a
                href="https://wa.me/2348063862295"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
              >
                +234 806 368 6295
              </a>
            </p>
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className={`transition-colors ${isActive("/privacy") ? "text-secondary font-semibold" : "hover:text-primary"}`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className={`transition-colors ${isActive("/terms") ? "text-secondary font-semibold" : "hover:text-primary"}`}
            >
              Terms of Service
            </Link>
            <Link
              href="/accessibility"
              className={`transition-colors ${isActive("/accessibility") ? "text-secondary font-semibold" : "hover:text-primary"}`}
            >
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
