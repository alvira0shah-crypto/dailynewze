"use client"
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "../icons";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Monitor, Smartphone, Bot, Menu, X, ShoppingCart, Users, Handshake, Shield, FileText, AlertTriangle } from 'lucide-react';
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { useCart } from "@/hooks/use-cart";

const productLinks = [
    {
        title: "PC Products",
        href: "/products/pc",
        description: "Unlock premium features for PC gaming.",
        icon: <Monitor />,
    },
    {
        title: "iOS Products",
        href: "/products/ios",
        description: "Enhance your gameplay on iOS devices.",
        icon: <Smartphone />,
    },
    {
        title: "Android Products",
        href: "/products/android",
        description: "Get the edge on Android with our tools.",
        icon: <Smartphone />,
    },
    {
        title: "More Coming Soon...",
        href: "#",
        description: "Exciting new products are on the way.",
        icon: <Bot />,
        disabled: true,
    }
]

const allLegalLinks = [
  {
      title: 'About Us',
      href: '/about',
      description: 'Learn more about our story and team',
      icon: <Users className="w-4 h-4" />,
  },
  {
      title: 'Contact Us',
      href: '/contact',
      description: 'Get in touch with us for any questions',
      icon: <Handshake className="w-4 h-4" />,
  },
  { title: 'Disclaimer', href: '/disclaimer', description: 'Read our disclaimer', icon: <AlertTriangle className="w-4 h-4" /> },
  { title: 'Privacy Policy', href: '/privacy-policy', description: 'Our commitment to your privacy', icon: <Shield className="w-4 h-4" /> },
  { title: 'Terms & Conditions', href: '/terms-of-service', description: 'The rules of using our site', icon: <FileText className="w-4 h-4" /> },
]

export function Header() {
  const [expanded, setExpanded] = React.useState(false);
  const { cartItems } = useCart();
  const user = null; // Placeholder
  const loading = false; // Placeholder
  const categories = getCategories();
  const mainNavLinks = [
      ...categories.map((c) => ({
        title: c.name,
        href: `/${c.slug}`,
        description: `Latest articles in ${c.name}`,
        icon: c.slug === 'technology' ? <Monitor className="w-4 h-4" /> : c.slug === 'health' ? <Users className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />
      })),
  ];


  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="relative top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-6xl">
        <div className="relative flex items-center justify-between h-16 bg-white/80 backdrop-blur-sm rounded-2xl px-4 sm:px-6 border">
          
          <div className="flex items-center">
              <Logo />
          </div>

          <div className="hidden md:flex items-center justify-center">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                            {mainNavLinks.map((item) => (
                                <ListItem
                                    key={item.title}
                                    title={item.title}
                                    href={item.href}
                                    icon={item.icon}
                                >
                                    {item.description}
                                </ListItem>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid grid-cols-[1fr_2fr] w-[600px] lg:w-[700px] p-4">
                          <div className="relative h-full">
                              <NavigationMenuLink asChild>
                                  <Link
                                      href="/products"
                                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted no-underline outline-none focus:shadow-md"
                                  >
                                      <Image
                                          src="https://iili.io/K4TDWCX.webp"
                                          alt="Products promotion"
                                          fill
                                          className="object-cover rounded-md"
                                          data-ai-hint="gaming abstract"
                                      />
                                      <div className="absolute inset-0 bg-black/40 rounded-md" />
                                      <div className="relative p-4 text-white">
                                          <h3 className="text-lg font-bold font-headline">All Products</h3>
                                          <p className="text-sm mt-1">Explore our full range of digital keys and services.</p>
                                      </div>
                                  </Link>
                              </NavigationMenuLink>
                          </div>
                          <ul className="grid grid-cols-2 gap-3 p-2">
                            {productLinks.map((product) => (
                              <li key={product.title}>
                                <ListItem
                                  title={product.title}
                                  href={product.href}
                                  icon={product.icon}
                                  className={cn(product.disabled && "opacity-50 cursor-not-allowed")}
                                >
                                  {product.description}
                                </ListItem>
                              </li>
                            ))}
                          </ul>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Legal</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[400px] grid-cols-[_0.75fr_1fr] p-4 md:w-[500px] lg:w-[550px]">
                        <div className="relative flex h-full w-full select-none flex-col justify-end rounded-l-lg no-underline outline-none focus:shadow-md">
                          <Image
                              src="https://i.postimg.cc/pL1DP3b4/dall-e-2024-07-27-04-18-05-a-professional-and-abstract-background-image-for-a-legal-section-of.webp"
                              alt="Legal section background"
                              fill
                              className="object-cover rounded-l-lg"
                              data-ai-hint="legal abstract"
                          />
                          <div className="absolute inset-0 bg-black/60 rounded-l-lg" />
                          <div className="relative p-4 text-primary-foreground">
                            <div>
                              <p className="text-sm font-medium mb-1">Our Policies</p>
                              <p className="text-xs text-white/80">
                                Read about our terms, privacy, and user agreements.
                              </p>
                            </div>
                            <div className="mt-6">
                              <Button size="sm" className="bg-white/90 text-blue-900 hover:bg-white" asChild>
                                <Link href="/privacy-policy">
                                  Privacy Hub
                                </Link>
                              </Button>
                            </div>
                          </div>
                        </div>
                        <ul className="grid grid-cols-1 gap-2 p-2">
                          {allLegalLinks.map((item) => (
                            <li key={item.title}>
                              <ListItem
                                title={item.title}
                                href={item.href}
                                icon={item.icon}
                                className="hover:bg-accent/10 focus:bg-accent/10 transition-all duration-200 ease-in-out hover:-translate-y-0.5"
                              >
                                {item.description}
                              </ListItem>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center justify-end gap-2">
                {loading ? (
                <div className="flex items-center gap-2">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-8 w-20" />
                </div>
                ) : user ? (
                <>
                    <Link href="/cart">
                    <Button variant="ghost" size="icon" className="relative">
                        <ShoppingCart className="h-5 w-5" />
                         {cartItems.length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                {cartItems.length}
                            </span>
                        )}
                        <span className="sr-only">Cart</span>
                    </Button>
                    </Link>
                    <Button asChild>
                    <Link href="/my-account">My Account</Link>
                    </Button>
                </>
                ) : (
                <>
                    <Button asChild variant="ghost">
                    <Link href="/login">Log In</Link>
                    </Button>
                    <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                    </Button>
                </>
                )}
            </div>

            <div className="flex md:hidden">
                <button type="button" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
                {!expanded ? (
                    <Menu className="w-7 h-7" />
                ) : (
                    <X className="w-7 h-7" />
                )}
                </button>
            </div>
          </div>

        </div>
        {expanded && (
          <nav className="bg-white/80 backdrop-blur-sm rounded-2xl mt-2 p-4 border max-h-[80vh] overflow-y-auto">
            <div className="grid gap-y-2">
              <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase">Categories</p>
              {mainNavLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setExpanded(false)}
                    title={link.title}
                    className="flex items-center p-3 text-base font-medium transition-all duration-200 rounded-md hover:bg-accent"
                  >
                    {link.title}
                </Link>
              ))}
              <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase mt-4">Products</p>
               {productLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setExpanded(false)}
                    title={link.title}
                    className={cn("flex items-center p-3 text-base font-medium transition-all duration-200 rounded-md hover:bg-accent", link.disabled && "opacity-50 cursor-not-allowed")}
                  >
                    {link.title}
                </Link>
              ))}
              <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase mt-4">Legal</p>
              {allLegalLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setExpanded(false)}
                    title={link.title}
                    className="flex items-center p-3 text-base font-medium transition-all duration-200 rounded-md hover:bg-accent"
                  >
                    {link.title}
                </Link>
              ))}
            </div>
             <div className="mt-4 pt-4 border-t">
              {loading ? (
                 <div className="flex items-center gap-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
              ) : user ? (
                 <div className="flex items-center gap-2">
                    <Button asChild className="w-full">
                        <Link href="/my-account">My Account</Link>
                    </Button>
                    <Link href="/cart">
                        <Button variant="outline" size="icon" className="relative w-10">
                            <ShoppingCart className="h-5 w-5" />
                             {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                                    {cartItems.length}
                                </span>
                            )}
                            <span className="sr-only">Cart</span>
                        </Button>
                    </Link>
                 </div>
              ) : (
                <div className="flex items-center gap-2">
                    <Button asChild variant="ghost" className="w-full">
                    <Link href="/login">Log In</Link>
                    </Button>
                    <Button asChild className="w-full">
                    <Link href="/signup">Sign Up</Link>
                    </Button>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}


const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { icon?: React.ReactNode }
>(({ className, title, children, icon, ...props }, ref) => {
  return (
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-3">
            {icon && (
                <div className="p-2 bg-accent/50 border rounded-md">
                    {icon}
                </div>
            )}
            <div className="flex flex-col">
              <div className="text-sm font-medium leading-none">{title}</div>
               <p className="line-clamp-2 text-sm leading-snug text-muted-foreground mt-1">
                {children}
              </p>
            </div>
          </div>
        </a>
      </NavigationMenuLink>
  );
});
ListItem.displayName = "ListItem"

const getCategories = () => [
  { name: 'Technology', slug: 'technology' },
  { name: 'Health', slug: 'health' },
  { name: 'Apps', slug: 'apps' },
];

    