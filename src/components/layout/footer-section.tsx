
import Link from "next/link";
import { Logo } from "../icons";
import { Button } from "../ui/button";
import { Facebook, Github, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { NewsletterSection } from "./newsletter-section";

const ComingSoonBadge = () => (
    <span className="ml-2 text-xs bg-destructive text-destructive-foreground font-semibold px-2 py-0.5 rounded-full">
      Soon
    </span>
  );

export function FooterSection() {
    const companyLinks = [
        { href: '#', label: 'TikTok Tips', soon: true },
        { href: '#', label: 'Facebook Tips', soon: true },
        { href: '#', label: 'Instagram Tips', soon: true },
        { href: '#', label: 'News & Media', soon: true },
      ];
    
      const serviceLinks = [
        { href: '#', label: 'TikTok Service', soon: true },
        { href: '#', label: 'Facebook Service', soon: true },
        { href: '#', label: 'Instagram Service', soon: true },
        { href: '#', label: 'Social Media Promo', soon: true },
      ];
      
      const helpLinks = [
          { href: '/about', label: 'About Us' },
          { href: '/disclaimer', label: 'Disclaimer' },
          { href: '/privacy-policy', label: 'Privacy Policy' },
          { href: '/terms-of-service', label: 'Terms & Conditions' },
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
            <p className="text-muted-foreground max-w-md mb-6">
                Your daily source for the latest insights on Technology, Health, Apps, and more.
            </p>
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
                        <Link href={link.href!} className="text-muted-foreground hover:text-primary transition-colors">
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
                        <Link href={link.href!} className="text-muted-foreground hover:text-primary transition-colors">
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
                        <Link href={link.href!} className="text-muted-foreground hover:text-primary transition-colors">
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground gap-4">
          <p className="text-center sm:text-left">&copy; 2025 Daily Newze. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
