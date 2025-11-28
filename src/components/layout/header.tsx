'use client';
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { createPortal } from 'react-dom';
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import type { LucideIcon } from 'lucide-react';
import {
	Users,
	FileText,
	Shield,
	Handshake,
	Monitor,
    Smartphone,
    Bot,
} from 'lucide-react';
import { Logo } from '../icons';
import { getCategories } from '@/lib/data';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SheetHeader, SheetTitle } from '../ui/sheet';
import Image from 'next/image';

type LinkItem = {
	title: string;
	href: string;
	icon?: LucideIcon;
	description?: string;
};

const productLinks = [
    {
        title: "PC Products",
        href: "/products/pc",
        description: "Unlock premium features for PC gaming.",
        icon: <Monitor className="size-4" />,
    },
    {
        title: "iOS Products",
        href: "/products/ios",
        description: "Enhance your gameplay on iOS devices.",
        icon: <Smartphone className="size-4" />,
    },
    {
        title: "Android Products",
        href: "/products/android",
        description: "Get the edge on Android with our tools.",
        icon: <Smartphone className="size-4" />,
    },
    {
        title: "More Coming Soon...",
        href: "#",
        description: "Exciting new products are on the way. Stay tuned!",
        icon: <Bot className="size-4" />,
        disabled: true,
    }
]

export function Header() {
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);
    const categories = getCategories();
    const pathname = usePathname();

    const mainNavLinks = [
        ...categories.map((c) => ({
          title: c.name,
          href: `/${c.slug}`,
          description: `Latest articles in ${c.name}`,
        })),
    ];

    const companyLinks: LinkItem[] = [
        {
            title: 'About Us',
            href: '/about',
            description: 'Learn more about our story and team',
            icon: Users,
        },
        {
            title: 'Contact Us',
            href: '/contact',
            description: 'Get in touch with us',
            icon: Handshake,
        },
    ];

    const legalLinks: LinkItem[] = [
        { title: 'Privacy Policy', href: '/privacy-policy', icon: Shield, description: 'Our commitment to your privacy.' },
        { title: 'Cookies Policy', href: '/cookies-policy', icon: FileText, description: 'How we use cookies.' },
        { title: 'Disclaimer', href: '/disclaimer', icon: FileText, description: 'Important disclaimers.' },
        { title: 'DMCA', href: '/dmca', icon: FileText, description: 'Copyright policy.' },
    ];


	React.useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header
			className={cn('sticky top-0 z-50 w-full border-b border-transparent', {
				'bg-background/95 supports-[backdrop-filter]:bg-background/50 border-border backdrop-blur-lg':
					scrolled,
			})}
		>
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
				<div className="flex items-center gap-5">
					<Link href="/" className="flex items-center">
						<Logo />
					</Link>
					<NavigationMenu className="hidden md:flex">
						<NavigationMenuList>
							<NavigationMenuItem>
								<NavigationMenuTrigger>Categories</NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
										{mainNavLinks.map((item) => (
											<li key={item.title}>
                                                <ListItem
                                                    title={item.title}
                                                    href={item.href}
                                                >
                                                    {item.description}
                                                </ListItem>
                                            </li>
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
                                                    src="https://picsum.photos/seed/products/600/800"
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
                                            className={cn(product.disabled && "opacity-50 cursor-not-allowed")}
                                        >
                                            {product.description}
                                        </ListItem>
                                        ))}
                                    </ul>
                                </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                            <NavigationMenuItem>
								<NavigationMenuTrigger>Company</NavigationMenuTrigger>
								<NavigationMenuContent>
									<div className="grid md:w-[550px] lg:w-[650px] grid-cols-2 gap-4 p-4">
                                        <ul className="flex flex-col gap-2">
                                            {companyLinks.map((item, i) => (
                                                <li key={i}>
                                                    <ListItem {...item} />
                                                </li>
                                            ))}
                                        </ul>
										<ul className="space-y-1 p-2 bg-muted/50 rounded-md">
                                            <li className='px-2 pb-1'>
                                                <p className='text-sm font-medium text-muted-foreground'>Legal</p>
                                            </li>
											{legalLinks.map((item, i) => (
												<li key={i}>
                                                    <ListItem {...item} hideIcon={true} />
												</li>
											))}
										</ul>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
				</div>
				<div className="hidden items-center gap-2 md:flex">
					<Button variant="ghost" asChild>
                        <Link href="/contact">Contact Us</Link>
                    </Button>
					<Button asChild>
                        <Link href="/">Get Started</Link>
                    </Button>
				</div>
				<Button
					size="icon"
					variant="outline"
					onClick={() => setOpen(!open)}
					className="md:hidden"
					aria-expanded={open}
					aria-controls="mobile-menu"
					aria-label="Toggle menu"
				>
					<MenuToggleIcon open={open} className="size-5" />
				</Button>
			</div>
			<MobileMenu open={open} className="flex flex-col justify-between gap-2 overflow-y-auto">
                <div>
                    <span className="text-sm font-medium text-muted-foreground px-2">Categories</span>
                    <ul className="flex w-full flex-col gap-y-1 mt-1">
                        {mainNavLinks.map((link) => (
                            <li key={link.title}>
                                <ListItem {...link} onClick={() => setOpen(false)} />
                            </li>
                        ))}
                    </ul>
                     <span className="text-sm font-medium text-muted-foreground px-2 mt-4 block">Products</span>
                    <ul className="flex w-full flex-col gap-y-1 mt-1">
                        {productLinks.map((link) => (
                            <li key={link.title}>
                                <ListItem {...link} onClick={() => setOpen(false)} />
                            </li>
                        ))}
                    </ul>
                    <span className="text-sm font-medium text-muted-foreground px-2 mt-4 block">Company</span>
                    <ul className="flex w-full flex-col gap-y-1 mt-1">
                        {companyLinks.map((link) => (
                            <li key={link.title}>
                                <ListItem {...link} onClick={() => setOpen(false)} />
                            </li>
                        ))}
                    </ul>
                     <span className="text-sm font-medium text-muted-foreground px-2 mt-4 block">Legal</span>
                    <ul className="flex w-full flex-col gap-y-1 mt-1">
                        {legalLinks.map((link) => (
                            <li key={link.title}>
                                <ListItem {...link} onClick={() => setOpen(false)} />
                            </li>
                        ))}
                    </ul>
                </div>
				<div className="flex flex-col gap-2">
					<Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href="/contact" onClick={() => setOpen(false)}>Contact Us</Link>
					</Button>
					<Button className="w-full" asChild>
                        <Link href="/" onClick={() => setOpen(false)}>Get Started</Link>
                    </Button>
				</div>
			</MobileMenu>
		</header>
	);
}

type MobileMenuProps = React.ComponentProps<'div'> & {
	open: boolean;
};

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
	if (!open || typeof window === 'undefined') return null;

	return createPortal(
		<div
			id="mobile-menu"
			className={cn(
				'bg-background/95 supports-[backdrop-filter]:bg-background/50 backdrop-blur-lg',
				'fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-y md:hidden',
			)}
		>
            <div className="p-4">
                <SheetHeader>
                    <SheetTitle className="sr-only">Menu</SheetTitle>
                </SheetHeader>
                <div
                    data-slot={open ? 'open' : 'closed'}
                    className={cn(
                        'data-[slot=open]:animate-in data-[slot=open]:zoom-in-97 ease-out',
                        'size-full',
                        className,
                    )}
                    {...props}
                >
                    {children}
                </div>
            </div>
		</div>,
		document.body,
	);
}

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'> & {
    title: string;
    icon?: React.ReactNode;
    hideIcon?: boolean;
  }
>(({ className, title, children, icon, hideIcon, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-x-2">
            {icon && !hideIcon && (
                <div className="flex size-8 items-center justify-center rounded-md border bg-muted shadow-sm">
                    {icon}
                </div>
            )}
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem"


function useScroll(threshold: number) {
	const [scrolled, setScrolled] = React.useState(false);

	const onScroll = React.useCallback(() => {
		setScrolled(window.scrollY > threshold);
	}, [threshold]);

	React.useEffect(() => {
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, [onScroll]);

	React.useEffect(() => {
		onScroll();
	}, [onScroll]);

	return scrolled;
}
    