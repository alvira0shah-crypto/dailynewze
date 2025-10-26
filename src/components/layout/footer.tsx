import { getArticles } from "@/lib/data"
import { Logo } from "../icons"
import Link from 'next/link';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
    const popularPosts = getArticles().slice(0, 3);
    const randomPosts = getArticles().sort(() => 0.5 - Math.random()).slice(0, 3);

    return (
        <footer className="bg-card mt-16 border-t">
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
                        <h3 className="font-bold text-md mb-4">Categories</h3>
                        <ul className="space-y-3">
                            <li><Link href="/technology" className="text-muted-foreground hover:text-primary">Technology</Link></li>
                            <li><Link href="/health" className="text-muted-foreground hover:text-primary">Health</Link></li>
                            <li><Link href="/apps" className="text-muted-foreground hover:text-primary">Apps</Link></li>
                            <li><Link href="/about" className="text-muted-foreground hover:text-primary">About</Link></li>
                             <li><Link href="/contact" className="text-muted-foreground hover:text-primary">Contact</Link></li>
                        </ul>
                    </div>
                     <div>
                        <h3 className="font-bold text-md mb-4">Subscribe</h3>
                        <p className="text-muted-foreground mb-4">Get the latest posts delivered right to your inbox.</p>
                        <form className="flex">
                            <Input type="email" placeholder="Your Email" className="rounded-r-none focus-visible:ring-0 h-11" />
                            <Button className="rounded-l-none h-11">Subscribe</Button>
                        </form>
                    </div>
                </div>
            </div>
             <div className="border-t">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Daily Newze. All rights reserved.</p>
                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        <Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
                         <Link href="/cookies-policy" className="hover:text-primary">Cookie Policy</Link>
                        <Link href="/dmca" className="hover:text-primary">DMCA</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
