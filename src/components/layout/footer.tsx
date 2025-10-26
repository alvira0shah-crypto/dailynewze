import { getArticles } from "@/lib/data"
import { Logo } from "../icons"
import Link from 'next/link';
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";

export function Footer() {
    const popularPosts = getArticles().slice(0, 4);
    const randomPosts = getArticles().sort(() => 0.5 - Math.random()).slice(0, 4);

    return (
        <footer className="bg-secondary/50 mt-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Popular Posts</h3>
                        <div className="space-y-4">
                            {popularPosts.map(post => {
                                const image = PlaceHolderImages.find(p => p.id === post.image)
                                return (
                                    <Link key={post.id} href={`/${post.categorySlug}/${post.slug}`} className="flex items-center gap-4 group">
                                         {image && <div className="flex-shrink-0 h-16 w-16 relative rounded-md overflow-hidden">
                                            <Image src={image.imageUrl} alt={post.title} fill className="object-cover"/>
                                        </div>}
                                        <div>
                                            <h4 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors">{post.title}</h4>
                                            <p className="text-xs text-muted-foreground mt-1">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Random Posts</h3>
                         <div className="space-y-4">
                            {randomPosts.map(post => {
                                const image = PlaceHolderImages.find(p => p.id === post.image)
                                return (
                                    <Link key={post.id} href={`/${post.categorySlug}/${post.slug}`} className="flex items-center gap-4 group">
                                         {image && <div className="flex-shrink-0 h-16 w-16 relative rounded-md overflow-hidden">
                                            <Image src={image.imageUrl} alt={post.title} fill className="object-cover"/>
                                        </div>}
                                        <div>
                                            <h4 className="font-semibold text-sm leading-tight group-hover:text-primary transition-colors">{post.title}</h4>
                                            <p className="text-xs text-muted-foreground mt-1">{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-sm uppercase tracking-wider mb-4">Contact Me</h3>
                        <form className="space-y-4">
                            <Input placeholder="Your Name" />
                            <Input type="email" placeholder="Your Email" />
                            <Textarea placeholder="Your Message" />
                            <Button type="submit">Send Message</Button>
                        </form>
                    </div>
                </div>

                <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Daily Newze. All rights reserved.</p>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <Link href="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
                        <Link href="/about" className="hover:text-primary">About</Link>
                        <Link href="/contact" className="hover:text-primary">Contact</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
