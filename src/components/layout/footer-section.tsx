import Link from "next/link";
import { Logo } from "../icons";
import { Button } from "../ui/button";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { DribbbleIcon, PinterestIcon } from "../icons";
import { NewsletterSection } from "./newsletter-section";

const ComingSoonBadge = () => (
    <span className="ml-2 text-xs bg-destructive text-destructive-foreground font-semibold px-2 py-0.5 rounded-full">
      Soon
    </span>
  );

export function FooterSection() {
  const companyLinks = [
    { href: '/about', label: 'About Us' },
    { href: '#', label: 'Leadership Team', soon: true },
    { href: '#', label: 'News & Media', soon: true },
    { href: '#', label: 'Our Products', soon: true },
  ];

  const serviceLinks = [
    { href: '#', label: 'Payment', soon: true },
    { href: '#', label: 'Billing', soon: true },
    { href: '#', label: 'Invoice', soon: true },
    { href: '#', label: 'Money Transfer', soon: true },
  ];
  
  const helpLinks = [
      { href: '#', label: 'Knowledge base', soon: true },
      { href: '#', label: 'Security resources', soon: true },
      { href: '/terms-of-service', label: 'Terms & Conditions' },
      { href: '/contact', label: 'Contact Us' },
  ];

  return (
    <footer className="bg-background border-t mt-16">
       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <NewsletterSection />
        </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Logo />
            </Link>
            <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-primary" />
                    <span>info@dailynewze.com</span>
                </li>
                <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <span>+92 300 6708486</span>
                </li>
                <li className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>Online, Worldwide</span>
                </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-md mb-4">Company</h3>
            <ul className="space-y-3">
              {companyLinks.map(link => (
                <li key={link.label}>
                    {link.soon ? (
                        <span className="text-muted-foreground/60 cursor-not-allowed flex items-center">
                            {link.label}
                            <ComingSoonBadge />
                        </span>
                    ) : (
                        <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                            {link.label}
                        </Link>
                    )}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-md mb-4">Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map(link => (
                <li key={link.label}>
                    {link.soon ? (
                        <span className="text-muted-foreground/60 cursor-not-allowed flex items-center">
                            {link.label}
                            <ComingSoonBadge />
                        </span>
                    ) : (
                        <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                            {link.label}
                        </Link>
                    )}
                </li>
              ))}
            </ul>
          </div>

          <div>
             <h3 className="font-bold text-md mb-4">Help</h3>
            <ul className="space-y-3">
              {helpLinks.map(link => (
                <li key={link.label}>
                    {link.soon ? (
                        <span className="text-muted-foreground/60 cursor-not-allowed flex items-center">
                            {link.label}
                            <ComingSoonBadge />
                        </span>
                    ) : (
                        <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                            {link.label}
                        </Link>
                    )}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Daily Newze. All rights reserved.</p>
           <div className="flex items-center space-x-3 mt-4 md:mt-0">
              <Button variant="ghost" size="icon" asChild className="text-muted-foreground hover:text-primary">
                <a href="#" aria-label="Facebook"><Facebook className="w-5 h-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild className="text-muted-foreground hover:text-primary">
                <a href="#" aria-label="Twitter"><Twitter className="w-5 h-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild className="text-muted-foreground hover:text-primary">
                <a href="#" aria-label="Instagram"><Instagram className="w-5 h-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild className="text-muted-foreground hover:text-primary">
                <a href="#" aria-label="LinkedIn"><Linkedin className="w-5 h-5"/></a>
              </Button>
            </div>
        </div>
      </div>
    </footer>
  );
}
