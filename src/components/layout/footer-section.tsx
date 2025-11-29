import Link from "next/link";
import { Logo } from "../icons";
import { Button } from "../ui/button";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function FooterSection() {
  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
  ];

  const categoryLinks = [
    { href: '/technology', label: 'Technology' },
    { href: '/health', label: 'Health' },
    { href: '/apps', label: 'Apps' },
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Logo />
            </Link>
            <p className="text-muted-foreground max-w-md mb-6">
              Discover the latest news and insights on Technology, Health, and Apps. Your daily dose of what matters.
            </p>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="icon" asChild>
                <a href="#" aria-label="Facebook"><Facebook /></a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="#" aria-label="Instagram"><Instagram /></a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="#" aria-label="Twitter"><Twitter /></a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href="#" aria-label="Youtube"><Youtube /></a>
              </Button>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-md mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-md mb-4">Categories</h3>
            <ul className="space-y-3">
              {categoryLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Daily Newze. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
