"use client"
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "../icons";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Monitor, Smartphone, Bot, Menu, X, ShoppingCart, Users, Handshake, Shield, FileText } from 'lucide-react';
import Image from "next/image";
import { Skeleton } from "../ui/skeleton";
import { useCart } from "@/hooks/use-cart";
import { getCategories } from "@/lib/data";

const companyLinks = [
    {
        title: 'About Us',
        href: '/about',
        description: 'Learn more about our story and team',
        icon: <Users />,
    },
    {
        title: 'Contact Us',
        href: '/contact',
        description: 'Get in touch with us',
        icon: <Handshake />,
    },
];

const legalLinks = [
    { title: 'Privacy Policy', href: '/privacy-policy', icon: <Shield />, description: 'Our commitment to your privacy.' },
    { title: 'Cookies Policy', href: '/cookies-policy', icon: <FileText />, description: 'How we use cookies.' },
    { title: 'Disclaimer', href: '/disclaimer', icon: <FileText />, description: 'Important disclaimers.' },
    { title: 'DMCA', href: '/dmca', icon: <FileText />, description: 'Copyright policy.' },
];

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
        description: "Exciting new products are on the way. Stay tuned!",
        icon: <Bot />,
        disabled: true,
    }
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
                    <NavigationMenuTrigger className="bg-transparent text-gray-700 hover:bg-gray-100 hover:text-black data-[state=open]:bg-gray-100 data-[state=open]:text-black focus:bg-gray-100 focus:text-black data-[active]:text-black">Categories</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                            {mainNavLinks.map((item) => (
                                <ListItem
                                    key={item.title}
                                    title={item.title}
                                    href={item.href}
                                >
                                    {item.description}
                                </ListItem>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-gray-700 hover:bg-gray-100 hover:text-black data-[state=open]:bg-gray-100 data-[state=open]:text-black focus:bg-gray-100 focus:text-black data-[active]:text-black">Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid grid-cols-[1fr_2fr] w-[600px] lg:w-[700px] p-4">
                          <div className="relative h-full">
                              <NavigationMenuLink asChild>
                                  <Link
                                      href="/products"
                                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted no-underline outline-none focus:shadow-md"
                                  >
                                      <Image
                                          src="https://i.postimg.cc/dVWzSn8J/steptodown-com648422.jpg"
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
                              <ListItem
                                key={product.title}
                                title={product.title}
                                href={product.href}
                                icon={product.icon}
                                className={cn("text-gray-700", product.disabled && "opacity-50 cursor-not-allowed")}
                              >
                                {product.description}
                              </ListItem>
                            ))}
                          </ul>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger className="bg-transparent text-gray-700 hover:bg-gray-100 hover:text-black data-[state=open]:bg-gray-100 data-[state=open]:text-black focus:bg-gray-100 focus:text-black data-[active]:text-black">Company</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[600px] grid-cols-[1fr_2fr] gap-4 p-4 bg-white">
                        <div className="relative">
                          <NavigationMenuLink asChild>
                              <Link
                                  className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted no-underline outline-none focus:shadow-md"
                                  href="#"
                              >
                                <Image 
                                  src="https://i.postimg.cc/2ymc5B4H/White-and-Black-Modern-New-Graduate-Professional-Resume-2.jpg" 
                                  alt="Header promotion" 
                                  fill
                                  className="object-cover w-full h-full rounded-md"
                                  data-ai-hint="company abstract" 
                                />
                              </Link>
                          </NavigationMenuLink>
                        </div>
                        <div className="flex flex-col">
                          <ul className="flex flex-col gap-3">
                              {companyLinks.map((component) => (
                                  <ListItem
                                  key={component.title}
                                  title={component.title}
                                  href={component.href}
                                  className="text-gray-700"
                                  >
                                  {component.description}
                                  </ListItem>
                              ))}

                          </ul>
                          <div className="mt-4">
                              <h3 className="font-medium text-sm text-gray-900 px-3">Policies</h3>
                              <ul className="grid grid-cols-2 gap-2 mt-2">
                                {legalLinks.slice(0, 4).map((component) => (
                                      <ListItem key={component.title} title={component.title} href={component.href} className="text-xs text-gray-700" />
                                  ))}
                              </ul>
                          </div>
                        </div>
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
                    <Button variant="ghost" size="icon" className="relative text-gray-700 hover:bg-gray-100 hover:text-black">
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
                <button type="button" className="text-gray-700" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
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
          <nav className="bg-white/80 backdrop-blur-sm rounded-2xl mt-2 p-4 border">
            <div className="grid gap-y-2">
              <Link
                  href="/products"
                  onClick={() => setExpanded(false)}
                  title="Products"
                  className="flex items-center p-3 text-base font-medium transition-all duration-200 rounded-md hover:bg-gray-100 text-gray-700"
                >
                  Products
              </Link>
              {mainNavLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setExpanded(false)}
                    title={link.title}
                    className="flex items-center p-3 text-base font-medium transition-all duration-200 rounded-md hover:bg-gray-100 text-gray-700"
                  >
                    {link.title}
                </Link>
              ))}
              {companyLinks.map(link => (
                <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setExpanded(false)}
                    title={link.title}
                    className="flex items-center p-3 text-base font-medium transition-all duration-200 rounded-md hover:bg-gray-100 text-gray-700"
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
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 focus:bg-gray-100",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            {icon && (
                <div className="p-2 bg-gray-100 rounded-lg shadow-inner text-gray-900">
                    {icon}
                </div>
            )}
            <div className="text-sm font-medium leading-none text-gray-900">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-gray-500">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem"
