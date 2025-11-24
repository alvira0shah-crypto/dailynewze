"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Youtube } from "lucide-react";
import { Logo } from "../icons";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import type { Category } from "@/types";

export function Header({ categories }: { categories: Category[] }) {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/ai", label: "AI" },
    { href: "/news", label: "News" },
    { href: "/loans", label: "Loans" },
    { href: "/social", label: "Social" },
    { href: "/health", label: "Health" },
    { href: "/program", label: "Program" },
    { href: "/updates", label: "Updates" },
    { href: "/insurance", label: "Insurance" },
    { href: "/technology", label: "Technology" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="container mx-auto">
        <div className="flex h-20 items-center justify-between bg-card px-4 sm:px-6 lg:px-8 border-b border-black rounded-b-xl">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Logo />
          </Link>
          
          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={cn(
                  "text-foreground/80 transition-colors hover:text-primary",
                  pathname === link.href && "text-primary font-semibold"
                )}
              >
                <span className="flex items-center gap-1">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center justify-end gap-2">
              <Button variant="outline" className="group transition-all duration-300 hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]" asChild>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                      <Youtube className="group-hover:scale-125 transition-transform duration-300" />
                      Youtube
                  </a>
              </Button>
              <Button asChild>
                  <Link href="/contact">Contact us</Link>
              </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-2">
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                  <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle navigation menu</span>
                  </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="flex flex-col w-full max-w-sm">
                      <SheetHeader>
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                      </SheetHeader>
                      <div className="py-6">
                          <Link href="/" className="flex items-center gap-2 font-semibold px-4">
                              <Logo />
                          </Link>
                      </div>
                      <nav className="flex flex-col gap-4 px-4">
                          {navLinks.map((link) => (
                          <Link
                              key={link.href + link.label}
                              href={link.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={cn(
                              "text-lg font-medium text-muted-foreground transition-colors hover:text-primary",
                              pathname === link.href && "text-primary"
                              )}
                          >
                              {link.label}
                          </Link>
                          ))}
                      </nav>
                      <div className="mt-auto flex flex-col gap-2 p-4">
                          <Button variant="outline" asChild>
                          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                                  <Youtube />
                                  Youtube
                              </a>
                          </Button>
                          <Button asChild>
                              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact us</Link>
                          </Button>
                      </div>
                  </SheetContent>
              </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
